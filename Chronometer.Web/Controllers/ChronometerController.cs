using Microsoft.AspNetCore.Mvc;

namespace Chronometer.Web.Controllers;

public class ChronometerController : Controller
{
   [HttpGet]
    public IActionResult Index()
    {
        return View();
    }
}