using System.ComponentModel.DataAnnotations;

namespace Gombabolt.API.Models;

public class UjGomba
{
    [Required]
    [StringLength(100)]
    public string Nev { get; set; } = "";

    [Range(1, int.MaxValue)]
    public int Ar { get; set; }

    [Required]
    [StringLength(500)]
    public string Leiras { get; set; } = "";
}
