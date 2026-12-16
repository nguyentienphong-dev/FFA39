using Gombabolt.API.Models;

namespace Gombabolt.API.Services;

public interface IGombaService
{
    List<Gomba> GetAll();
    Gomba Create(UjGomba ujGomba);
    bool Delete(int id);

    Gomba GetById(int id);
    Gomba Update(Gomba gomba);
}
