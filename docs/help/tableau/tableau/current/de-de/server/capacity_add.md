---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c91edc4de06e15321a6ff8ccaaf99e3ec0d561641f14af6b667c74053398433
title: Erweitern der Kapazität von Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/capacity_add.md
canonical_url: https://help.tableau.com/current/server/de-de/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1608a5ece305b9b708ee8973d7e6dc2be61d8e643b4616cfb7f1029dd8300973
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[Zum Hauptinhalt springen](#main-content)

# Erweitern der Kapazität von Tableau Server

Es kann sein, dass Sie die Kapazität Ihrer Tableau Server\-Installation erweitern müssen, damit Sie die Anzahl an Benutzern (sofern Sie eine benutzerbasierte Lizenz haben) oder an Kernen (sofern Sie eine kernbasierte Lizenz haben) steigern können.

Tableau stellt Ihnen einen neuen Lizenzschlüssel bereit, der die Kapazität Ihrer bestehenden Tableau Server-Installation erweitert. Sie müssen diesen Key aktivieren und zusammen mit Ihren bestehenden Product Keys verwenden, um die gesamte Kapazität (inklusive Erweiterung) entsprechend der Lizenz nutzen zu können. Für jedes Feature (z. B. "Datenmanagement") und für jeden Lizenztyp (z. B. "Explorer") ist ein Schlüssel erforderlich. Weitere Informationen zur Beziehung zwischen Schlüsseln und Lizenzen finden Sie unter [tsm licenses list](https://help.tableau.com/current/server/de-de/cli_licenses_tsm.htm#TSMLicenseList).

Befolgen Sie die nachfolgenden Schritte, um Tableau Server einen Product Key hinzuzufügen.

Wenn Ihr Tableau Server nicht mit dem Internet verbunden ist, müssen Sie eine Offline-Aktivierung durchführen. Siehe [Offline-Aktivieren von Tableau Server](https://help.tableau.com/current/server/de-de/activate_off.htm).

**Hinweis:** Wenn Sie auf Tableau Server, Version 2021.1 oder höher, aktualisiert haben, müssen Sie Tableau Server beim Hinzufügen von Kapazitäten nicht mehr neu starten. Weitere Informationen finden Sie unter [Zero Downtime-Lizenzierung](https://help.tableau.com/current/server/de-de/license_zero_downtime.htm).

1. Wenn der Computer, auf dem Tableau Server ausgeführt wird, für die Verbindung mit dem Internet über einen weiterleitenden Proxy konfiguriert wurde, befolgen Sie das Verfahren im Thema [Konfigurieren von Product Key-Vorgängen mit Forward-Proxy](https://help.tableau.com/current/server/de-de/activate_proxy.htm), bevor Sie fortfahren.
2. Öffnen Sie TSM in einem Browser:
    
    `https://<tsm-computer-name>:8850`
3. Klicken Sie auf Lizenzierung in der Registerkarte Konfiguration und dann auf Lizenz aktivieren.
    
    ![Lizenzkonfigurationsseite, auf der eine Liste der Tableau Server-Lizenzen und deren Ablaufdaten angezeigt werden.](/tableau/current/de-de/server/de-de/Img/licensing.png)
4. Geben oder fügen Sie Ihren neuen Product Key ein, und klicken Sie dann auf **Aktivieren**:
    
    ![Popup zur Lizenzaktivierung mit einem Feld zur Eingabe eines 20-stelligen Tableau Server-Produktschlüssels.](/tableau/current/de-de/server/de-de/Img/license-activate02_tsm.png)
5. Nach dem Aktivieren der Lizenz werden Sie möglicherweise aufgefordert, sich bei Tableau zu registrieren. Geben Sie auf der Seite "Registrieren" Ihre Informationen in die Felder ein und klicken Sie auf Registrieren.
    
    ![Registrierungsschritt des Tableau Server-Aktivierungsassistenten mit den erforderlichen Feldern zum Ausfüllen von Kontaktinformationen, Unternehmensinformationen und regionalen Details.](/tableau/current/de-de/server/de-de/Img/install_02_register.png)

1. Wenn der Computer, auf dem Tableau Server ausgeführt wird, für die Verbindung mit dem Internet über einen weiterleitenden Proxy konfiguriert wurde, befolgen Sie das Verfahren im Thema [Konfigurieren von Product Key-Vorgängen mit Forward-Proxy](https://help.tableau.com/current/server/de-de/activate_proxy.htm), bevor Sie fortfahren.
2. Kopieren Sie den Product Key auf Ihren Computer.
3. Führen Sie den folgenden Befehl aus:
    
    `tsm licenses activate --license-key <license key>`,
4. Nachdem Sie die Lizenz aktiviert haben, müssen Sie Tableau Server möglicherweise registrieren. Dazu können Sie eine Registrierungsdatei erstellen und als Option mit dem Befehl `tsm register` übergeben.
    
    1. Erzeugen Sie eine Vorlage, die Sie bearbeiten können, indem Sie den folgenden Befehl ausführen:
        
        `tsm register --template > /path/to/<registration_file>.json`
    2. Bearbeiten Sie die Vorlagendatei, um Ihre ausgefüllte Registrierungsdatei zu erstellen.
        
        Nachfolgend sehen Sie ein Beispiel für eine Registrierungsdatei im erforderlichen Format:
        
        {
         "zip" : "97403",
         "country" : "USA",
         "city" : "Springfield",
         "last\_name" : "Simpson",
         "industry" : "Energy",
         "eula" : "yes",
         "title" : "Safety Inspection Engineer",
         "phone" : "5558675309",
         "company" : "Example",
         "state" : "OR",
         "department" : "Engineering",
         "first\_name" : "Homer",
         "email" : "homer@example.com"
        }
    3. Übermitteln Sie die Datei nach der Speicherung der Änderungen in der Datei mit der Option `--file`, um Tableau Server zu registrieren:
        
        `tsm register --file /path/to/<registration_file>.json`
        
        Beispiel:
        
        `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`