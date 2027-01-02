---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c21d21407f3f730f64dbd61a97b19def98aaf456e4d31db4b278385e5145872
title: Fehler aufgrund von Drittanbieter-Cookies
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/trusted_auth_trouble_cookie.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/trusted_auth_trouble_cookie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a012dac213ac34efdfd5df6de26b770b8a674010a224024c9020ba01052a3ab0
description: Resolve third-party and first-party cookie restriction errors.
---
[Zum Hauptinhalt springen](#main-content)

# Fehler durch die Einschränkung von Cookies

Wenn sich ein Benutzer bei Tableau Server anmeldet, wird ein Sitzungs-Cookie in seinem lokalen Browser gespeichert. Anhand des gespeicherten Cookies verwaltet Tableau Server die Authentifizierung des angemeldeten Benutzers und den Zugriff auf den Server. Da der Cookie in der gleichen Domäne oder Unterdomäne wie die Adressleiste des Browsers angelegt wird, wird er als Erstanbieter-Cookie betrachtet. Wenn der Browser des Benutzers so konfiguriert ist, dass Erstanbieter-Cookies blockiert werden, ist eine Anmeldung bei Tableau Server nicht möglich.

Wenn sich der Benutzer über eine eingebettete Ansicht bei Tableau Server oder bei einer Umgebung mit vertrauenswürdiger Authentifizierung anmeldet, geschieht dasselbe: es wird ein Cookie gespeichert. In diesem Fall behandelt der Browser den Cookie als Drittanbieter-Cookie. Dies liegt daran, dass der Cookie in einer anderen Domäne angelegt wird als die, die in der Adressleiste des Browsers angezeigt wird. Wenn der Browser des Benutzers so konfiguriert ist, dass Drittanbieter-Cookies blockiert werden, ist eine Anmeldung bei Tableau Server nicht möglich. Um diesen Fehler zu vermeiden, müssen Webbrowser so konfiguriert werden, dass Cookies von Drittanbietern zugelassen werden.