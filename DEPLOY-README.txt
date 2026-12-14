ATGLOBAL MARKETING LTD – DEPLOYMENT CHECKLIST
=============================================

1. UPLOAD
   Upload EVERYTHING in this folder to the web root (usually public_html).
   Include the hidden file ".htaccess" – many file managers hide files that
   start with a dot, so switch on "Show hidden files" and check it is there.
   You can delete this README after deployment.

2. DNS – make both addresses work
   At the domain registrar / DNS provider for atglobals.co.uk:
     Type    Name   Value
     A       @      <your hosting server's IP address>
     CNAME   www    atglobals.co.uk
   (If your host gives you an IP for www instead, use an A record for www
   pointing to the same IP.)
   DNS changes can take up to 24–48 hours to spread worldwide.

3. SSL CERTIFICATE – must cover BOTH names
   In cPanel: SSL/TLS Status -> Run AutoSSL, and confirm the certificate lists
   both  atglobals.co.uk  AND  www.atglobals.co.uk.
   (On other hosts, issue a free Let's Encrypt certificate for both names.)
   Without this, https://www.atglobals.co.uk shows a security warning.

4. HOW THE TWO ADDRESSES BEHAVE
   https://atglobals.co.uk          -> opens the site (main address)
   https://www.atglobals.co.uk      -> opens the site via instant 301 redirect
   http://  (either)                -> redirected to https://atglobals.co.uk
   This is handled by .htaccess. One main address means Google ranks one
   site instead of splitting it between two "duplicate" copies.

5. TEST AFTER LAUNCH (each should land on https://atglobals.co.uk/)
     atglobals.co.uk
     www.atglobals.co.uk
     http://atglobals.co.uk
     http://www.atglobals.co.uk
   Also test https://atglobals.co.uk/anything-wrong  -> branded 404 page.

6. SEARCH ENGINES
   Google Search Console: add a "Domain" property for atglobals.co.uk
   (covers www and non-www), verify via DNS TXT record, then submit:
     https://atglobals.co.uk/sitemap.xml
   Bing Webmaster Tools: import from Google Search Console, or add the site
   and submit the same sitemap.

7. NOT USING APACHE / cPANEL?
   .htaccess only works on Apache (and LiteSpeed). On Netlify, Vercel,
   Cloudflare Pages or Nginx, the www redirect, HTTPS and caching are set in
   that platform's dashboard or config instead – ask your developer.

8. STILL TO CONNECT BEFORE LAUNCH
   - Contact and Careers forms (e.g. Formspree, or a PHP mailer on the host)
   - Privacy policy and Cookie policy pages
   - Company number in the footer
