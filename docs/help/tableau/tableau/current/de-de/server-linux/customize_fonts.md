---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b3e7e069b089c7e119f2d4e7226252a310dd9f87b6cd56520bb49c4fb11183e
title: Verwenden benutzerdefinierter Schriftarten in Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/customize_fonts.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa737af44f21d80e2b5ad5fa88f64caa6687e7f3d0e40ac734c10333ec631917
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden benutzerdefinierter Schriftarten in Tableau Server

Sie können in Tableau Server benutzerdefinierte Schriftarten verwenden. Wenn Sie dies tun, besteht die sicherste Möglichkeit darin, Folgendes zu berücksichtigen, um zu garantieren, dass die Benutzer über die von Ihnen angedachte Erfahrung verfügen:

–- Die Schriftarten müssen auf dem Computer installiert sein, auf dem Tableau Server ausgeführt wird. Starten Sie Tableau Server nach der Installation der Schriftarten neu, um die neuen Schriftarten verwenden zu können.
- Die Schriftarten müssen auf jedem Client-Computer installiert werden, der eine Verbindung zu Tableau Server herstellt. Sie müssen die Schriftarten lokal installieren, damit Ihr Browser sie korrekt anzeigen kann.
- Verwenden Sie als eine bewährte Methode "webSafe"-Schriftarten, die standardmäßig in allen wichtigen Browsern installiert sind. Dies erhöht die Wahrscheinlichkeit, dass die Schriftarten auf den Client-Geräten richtig dargestellt werden.
- Unterschiedliche Browser stellen dieselben Schriftarten unterschiedlich dar. Selbst wenn auf einem Clientbrowser die benutzerdefinierte Schriftart installiert ist, sieht sie möglicherweise bei der Anzeige in unterschiedlichen Browsern anders aus. Dies kann insbesondere mit Kommentaren oder Titeln bemerkenswert sein, in denen ein spezifischer Abstand für einen gewünschten Effekt verwendet wird.

**Hinweis:** Weitere Informationen zum Installieren von Schriftarten in Linux erhalten Sie in der Dokumentation und beim Support der Linux-Distribution.