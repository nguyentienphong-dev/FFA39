# Erdei Kincsek Gombabolt – indítási útmutató

1. Indítsd el a MariaDB szervert (XAMPP-ban a MySQL szolgáltatást).
2. Importáld a `sql_mdb/gombabolt.sql` teljes tartalmát phpMyAdminban vagy MariaDB-kliensben. Friss adatbázisban 10 rekord lesz. A mintaadatok árai fiktív oktatási adatok, Ft/kg egységben.
3. Az alapértelmezett helyi kapcsolat: localhost:3306, root, üres jelszó, gombabolt adatbázis. Ha eltér, módosítsd a `backend_c/Gombabolt.API/appsettings.json` állományt.
4. Futtasd a `backend_c/start.bat` állományt, vagy nyisd meg a `backend_c/Gombabolt.sln` megoldást Visual Studio 2022-ben, és indítsd a http profillal. Terminálból a backend_c mappában: `dotnet run --project Gombabolt.API --launch-profile http`.
5. Ellenőrizd az API-t: http://localhost:4000/api/gombak
6. Nyisd meg az index.html állományt a böngészőben (vagy VS Code Live Serverrel).

Szükséges: .NET 8 SDK, MariaDB; az első indításkor internetkapcsolat kellhet a NuGet csomagokhoz és a Bootstrap CDN-hez. A háttérkép helyi állomány (`kepek/gombak.svg`).

A backend és az SQL készen kapott infrastruktúra; nem részei a frontend pontozásnak. Helyi oktatási használatra készült. A két backend ugyanazt a 4000-es portot használja, ezért egyszerre csak az egyik példányt indítsd. Az SQL újrafuttatása nem írja felül a meglévő rekordokat, de a törölt mintaadatokat visszailleszti.

## API

| Metódus | Végpont | Sikeres válasz |
|---|---|---|
| GET | `/api/gombak` | 200, JSON tömb |
| POST | `/api/gombak` | 201, létrehozott objektum |
| DELETE | `/api/gombak/{id}` | 204, üres válasz |

A POST mezői: nev (szöveg, max. 100 karakter), ar (pozitív egész szám, Ft/kg), leiras (szöveg, max. 500 karakter). Az id automatikus. Hibás adat: 400; nem létező törlési azonosító: 404.

A Word-feladatlapban található a két feladatrész. A négy forrásállomány részben elkészített kiinduló anyag.
