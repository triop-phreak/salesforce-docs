---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bec42ffbbc454ce8b52a1e2b73ded770b160749f2c653e0c1323502a778b4389
title: Tableau Server-Clientdateidienst
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_cfs.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95a1b8e7e937c0df91b7eaac008542ef17233001e126d7e2145c5c5b313a571b
description: Understand the Tableau Server Client File Service (CFS).
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Clientdateidienst

Der Client-Dateidienst (Client File Service, CFS) speichert und verteilt die von TSM benötigten Dateien (z.B. Zertifikate, Anpassungsdateien, etc.). Dateien, die vom Client-Dateidienst hochgeladen und verwaltet werden, werden umbenannt und verschleiert, bevor sie an die Bereitstellung verteilt werden. Bei diesem Prozess werden auch die Dateiattribute parametrisiert, die von Tableau-Diensten benötigt werden. Daher werden Dateien nicht einem einzelnen Dateispeicherort im Dateisystem zugeordnet. Stellen Sie sicher, dass Sie über eine Off-Box-Sicherung aller vom CFS verwalteten Dateien verfügen.

Die folgenden Dateien werden vom CFS verwaltet:

- SAML-Zertifikatsdatei
- SAML-Schlüsseldatei
- SAML IdP Metadaten-Datei
- OpenID.static.file
- Kerberos.keytab-Datei
- LDAP Kerberos Keytab-Datei
- LDAP Kerberos Konfigurationsdatei
- Gegenseitige SSL-Zertifikatsdatei
- Gegenseitige SSL-Widerrufsdatei
- Anpassung der Header-Logodatei
- Anpassung Anmelde-Logo-Datei
- Anpassung kompakte Logo-Datei

Die folgenden Dateien werden nicht vom CFS verwaltet oder verteilt:

- Externe SSL-Dateien. Das Zertifikat und die Schlüsseldateien für externes SSL werden vom Koordinierungsdienst gespeichert und verwaltet. Sie müssen diese Dateien nicht manuell verteilen.
- SSL-Dateien für den externen LDAP-Identitätsspeicher. Sie müssen die SSL-Zertifikatsdatei manuell an jeden Knoten im Cluster verteilen. Siehe [Konfigurieren des verschlüsselten Kanals für den externen LDAP-Identitätsspeicher](https://help.tableau.com/current/server-linux/de-de/config_encrypt_ldap.htm).

Der Client File Service funktioniert ähnlich wie der Dateispeicher für Dateien, die von Geschäftsdiensten benötigt werden. Standardmäßig wird CFS nur auf dem Anfangsknoten Ihrer Tableau Server-Installation installiert. Für Bereitstellungen mit mehreren Knoten wird empfohlen, eine CFS-Instanz auf allen Knoten zu konfigurieren, auf denen Sie den Koordinationsdienst bereitstellen.

Wenn in einem Cluster ein Knoten ausfällt, auf dem Ihre einzige Instanz von CFS ausgeführt wird, gehen alle von CFS verwalteten Dateien verloren. Sie müssen CFS mit diesen Dateien neu auffüllen, indem Sie Zertifikate und benutzerdefinierte Images erneut importieren und entsprechende Konfigurationsänderungen vornehmen.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Client File Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des  Client File Service-Prozesses ist nicht auf der Seite "Status" sichtbar. Verwenden Sie CLI von TSM, um den Status anzuzeigen. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Client File Service-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>clientfileservice</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Was geschieht, wenn ein CFS-Prozess ausfällt? Nichts, solange es noch mindestens einen funktionierenden CFS-Prozess im Cluster gibt. Der Controller leitet die Dateiübertragungsanforderungen an den anderen funktionierenden CFS-Prozess weiter.

Fehlgeschlagene Client File Service-Prozesse werden automatisch neu gestartet, solange der Computer selbst fehlerfrei ist.