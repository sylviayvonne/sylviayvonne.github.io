# sylviayvonne.github.io
Sylvia Yvonne Portfolio
SYLVIA YVONNE PORTFOLIO — WINDOWS / XAMPP SETUP
===============================================

WHAT YOU NEED
-------------
XAMPP for Windows (https://www.apachefriends.org). You only need Apache
running — no PHP, no MySQL, no Node.js. This folder is plain HTML, CSS and
JavaScript, so it works offline.

STEP-BY-STEP
------------
1. Open XAMPP Control Panel and click "Start" next to Apache.
   Wait until the module name turns orange and says "Running".

2. Copy the "sylvia-portfolio" folder into XAMPP's web folder:
      C:\xampp\htdocs\
   So the folder ends up here:
      C:\xampp\htdocs\sylvia-portfolio\

   It must contain index.html directly:
      C:\xampp\htdocs\sylvia-portfolio\index.html

3. If you are replacing an older copy, delete the old
   C:\xampp\htdocs\sylvia-portfolio folder first, then copy the new one in.

4. Open your browser and go to:
      http://localhost//sylviayvonne.github.io/

   (If you typed http://localhost:8080//sylviayvonne.github.io/ and it did not
   work, Apache is using port 80 — use the address above.)

5. To update the site later, replace the files inside
   C:\xampp\htdocs\/sylviayvonne.github.io and refresh the browser page.

TROUBLESHOOTING
---------------
* "The page isn't working" / connection refused
  - Apache is not running. Start it in the XAMPP Control Panel.
  - Check the log: C:\xampp\apache\logs\error.log

* Port 80 already in use (Apache will not start)
  - In XAMPP Control Panel click "Config" next to Apache, then
    "httpd.conf", and change "Listen 80" to "Listen 8080".
    Then use http://localhost:8080//sylviayvonne.github.io/
  - Common cause: Skype or IIS using port 80. Quit Skype, or change
    the port as above.

* Windows blocks the copy
  - Right-click the folder you copied into htdocs, choose Properties,
    and untick "Read-only" if it is set. Or copy as an administrator.

* Page loads but looks old
  - Press Ctrl + F5 to clear the browser cache for that page.

WHAT IS IN HERE
---------------
index.html      The whole page
styles.css      Colours, layout, fonts, dark and light modes
script.js       Dark / light switch (remembers your choice)
assets/         Your photo, your CV (PDF), your certificate PDFs, fonts

Both appearance modes work: use the sun / moon button in the top right.
The choice is remembered on the computer that made it.
