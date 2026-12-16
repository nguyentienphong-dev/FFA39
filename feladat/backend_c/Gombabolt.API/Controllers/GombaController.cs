using Gombabolt.API.Models;
using Gombabolt.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace Gombabolt.API.Controllers;

[ApiController]
public class GombaController : ControllerBase
{
    private readonly IGombaService _gombaService;

    public GombaController(IGombaService gombaService)
    {
        _gombaService = gombaService;
    }

    [HttpGet("api/gombak")]
    public IActionResult Get()
    {
        return Ok( _gombaService.GetAll());
    }

    [HttpPost("api/gombak")]
    public IActionResult Post([FromBody] UjGomba ujGomba)
    {
        Gomba gomba = _gombaService.Create(ujGomba);
        return StatusCode(StatusCodes.Status201Created, gomba);
    }

    [HttpDelete("api/gombak/{id:int}")]
    public IActionResult Delete(int id)
    {
        if (!_gombaService.Delete(id))
        {
            return NotFound(new { message = "Nem található ilyen gomba." });
        }

        return NoContent();
    }

    [HttpGet("api/gombak/{id:int}")]
    public IActionResult GetById(int id)
    {
        return Ok(_gombaService.GetById(id));
    }

    [HttpPut("api/gombak/{id:int}")]
    public IActionResult Update([FromBody] Gomba gomba)
    {
        return Ok(_gombaService.Update(gomba));
    }
}
