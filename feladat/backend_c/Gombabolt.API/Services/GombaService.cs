using Gombabolt.API.Models;
using MySqlConnector;

namespace Gombabolt.API.Services;

public class GombaService : IGombaService
{
    private readonly string _connectionString;

    public GombaService(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("MariaDB")!;
    }

    public List<Gomba> GetAll()
    {
        var gombak = new List<Gomba>();

        using var connection = new MySqlConnection(_connectionString);
        connection.Open();

        const string sql = "SELECT id, nev, ar, leiras FROM gombak ORDER BY id";
        using var command = new MySqlCommand(sql, connection);
        using var reader = command.ExecuteReader();

        while (reader.Read())
        {
            gombak.Add(new Gomba
            {
                Id = reader.GetInt32(0),
                Nev = reader.GetString(1),
                Ar = reader.GetInt32(2),
                Leiras = reader.GetString(3)
            });
        }

        return gombak;
    }

    public Gomba Create(UjGomba ujGomba)
    {
        using var connection = new MySqlConnection(_connectionString);
        connection.Open();

        const string sql = @"INSERT INTO gombak (nev, ar, leiras)
                             VALUES (@nev, @ar, @leiras)";
        using var command = new MySqlCommand(sql, connection);

        command.Parameters.AddWithValue("@nev", ujGomba.Nev);
        command.Parameters.AddWithValue("@ar", ujGomba.Ar);
        command.Parameters.AddWithValue("@leiras", ujGomba.Leiras);

        command.ExecuteNonQuery();

        return new Gomba
        {
            Id = (int)command.LastInsertedId,
            Nev = ujGomba.Nev,
            Ar = ujGomba.Ar,
            Leiras = ujGomba.Leiras
        };
    }

    public bool Delete(int id)
    {
        using var connection = new MySqlConnection(_connectionString);
        connection.Open();

        const string sql = "DELETE FROM gombak WHERE id = @id";
        using var command = new MySqlCommand(sql, connection);
        command.Parameters.AddWithValue("@id", id);

        return command.ExecuteNonQuery() > 0;
    }

    public Gomba GetById(int id)
    {
        var gombak = new List<Gomba>();

        using var connection = new MySqlConnection(_connectionString);
        connection.Open();

        const string sql = "SELECT id, nev, ar, leiras FROM gombak Where @id = id";
        using var command = new MySqlCommand(sql, connection);
        command.Parameters.AddWithValue("@id", id);

        using var reader = command.ExecuteReader();
        reader.Read();

        return new Gomba
        {
            Id = reader.GetInt32(0),
            Nev = reader.GetString(1),
            Ar = reader.GetInt32(2),
            Leiras = reader.GetString(3)
        };
    }
    public Gomba Update(Gomba gomba)
    {
        using var connection = new MySqlConnection(_connectionString);
        connection.Open();

        const string sql = @"UPDATE gombak SET nev = @nev, ar = @ar, leiras = @leiras
                             WHERE id = @id";
        using var command = new MySqlCommand(sql, connection);

        command.Parameters.AddWithValue("@id", gomba.Id);
        command.Parameters.AddWithValue("@nev", gomba.Nev);
        command.Parameters.AddWithValue("@ar", gomba.Ar);
        command.Parameters.AddWithValue("@leiras", gomba.Leiras);

        command.ExecuteNonQuery();

        return new Gomba
        {
            Id = gomba.Id,
            Nev = gomba.Nev,
            Ar = gomba.Ar,
            Leiras = gomba.Leiras
        };
    }
}
