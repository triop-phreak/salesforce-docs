---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2cf1a4d2dde8d176f56f83af54b50b9fb2ab1304a98f1af5ce9985488f9b9472
title: Anzeigen von Serverlizenzen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/view_licenses.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/view_licenses.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64e61b0d25c871f13e30550c042479b2c204b53f6c7fbd80ea515081da15d62b
description: View Tableau Server licenses and product key information.
---
[Zum Hauptinhalt springen](#main-content)

# Anzeigen von Serverlizenzen

Serveradministratoren können die Lizenz- und Produktschlüsselinformationen für Tableau Server anzeigen.

## Anzeigen von Lizenzen über die Tableau Server\-Web-Benutzeroberfläche

Die Navigation zur Seite "Lizenzen" in Tableau Server ist davon abhängig, ob Sie über eine einzelne Site oder mehrere Sites verfügen:

- Klicken Sie auf einem Server mit einer Site auf Einstellungen und Lizenzen:
- Klicken Sie auf einem Server mit mehreren Sites im Site-Menü nacheinander auf Alle Sites verwalten, Einstellungen und Lizenzen:
    
    **Hinweis:** Die Option Alle Sites verwalten wird nur dann angezeigt, wenn Sie als Serveradministrator angemeldet sind.

Auf dieser Seite werden Informationen zu Lizenzen angezeigt, die auf Ihrem Server aktiviert wurden, einschließlich der Benutzer-basierten (befristet) und Kern-basierten Lizenzen.

1. Öffnen Sie TSM in einem Browser:
    
    http://<tsm-computer-name>:8850
2. Klicken Sie auf **Konfiguration**, und anschließend auf Lizenzierung:
    
    In der Tabelle werden der Produktschlüssel, das Ablaufdatum und das Ablaufdatum der Wartung angezeigt.
    
    **Hinweis**: Die von der TSM-Webschnittstelle bereitgestellten Informationen sind beschränkt. Verwenden Sie die TSM-Kommandozeile oder die Weboberfläche von Tableau Server, um weitere Lizenzierungsinformationen anzuzeigen, einschließlich der Anzahl Benutzer-basierter Lizenzen für die einzelnen Typen (Creator, Explorer und Viewer).

1. Öffnen Sie als Administrator eine Eingabeaufforderung auf dem Primärknoten (d.h. auf dem Knoten, auf dem TSM installiert ist).
2. Führen Sie den folgenden Befehl aus:
    
    `tsm licenses list`,

Der Befehl listet Lizenzen auf, die in der Tableau Server-Bereitstellung aktiviert sind.

Beispielsweise würde ein Server mit fünf Creator-Lizenzen, fünf Explorer-Lizenzen, 100 Viewer-Lizenzen und Datenmanagement eine Befehlsausgabe ähnlich der folgenden bereitstellen:

![Liste der vier Tableau-Lizenzen und Details zu ihren Ablaufdaten.](/tableau/current/de-de/server-linux/de-de/Img/license_list.png)

Die folgenden Felder werden zurückgegeben:

- **KEY**: Eine weltweit eindeutige, 16-stellige Zeichenfolge, die die Lizenz identifiziert.
- **TYP**: Beschreibt die Art der Lizenz
    - Laufzeit: Laufzeitlizenzen werden im Rahmen eines Abonnementplans gewährt und müssen verlängert werden. Das Ablaufdatum ist im Feld "LIC EXP" aufgeführt.
    - Unbefristet: Unbefristete Lizenzen werden einmal erworben und müssen nicht erneuert werden. Allerdings müssen sie für ein Update des MAINT EXP- oder des Wartungsablaufdatums aktualisiert werden.
    - Kerne: Kernlizenzen sind Lizenzen, die der Anzahl der Kerne auf den Computern entsprechen, auf denen bestimmte Tableau Server-Dienste ausgeführt werden. Kernlizenzen ermöglichen es Gastbenutzern, auf Ansichten zuzugreifen, die sich auf dem Server befinden oder in andere Webserver eingebettet sind. Im Rahmen von Kernlizenzen ist eine unbegrenzte Anzahl von Explorer- und Viewer-Benutzern möglich.
- **CREATOR**: Die Anzahl der Creator-Lizenzen, die für die Tableau Server-Bereitstellung erteilt wurden.
- **EXPLORER**: Die Anzahl der Explorer-Lizenzen, die für die Tableau Server-Bereitstellung erteilt wurden.
- **VIEWER**: Die Anzahl der Viewer-Lizenzen, die für die Tableau Server-Bereitstellung erteilt wurden.
- **DATENVERWALTUNG**: Tableau Server ist mit Datenmanagement lizenziert (`True` /`False` ). Siehe [Über Datenmanagement](https://help.tableau.com/current/server-linux/de-de/dm_overview.htm).
- **GASTZUGANG**: Tableau Server ist für einen Gastbenutzer lizenziert. Siehe [Gastbenutzer](https://help.tableau.com/current/server-linux/de-de/users_guest.htm). Wenn Sie einen Gastbenutzer nutzen möchten, benötigen Sie eine Kernlizenz. Siehe Feld "TYP".
- **LIC EXP**: Das Datum, an dem die Lizenz abläuft und Tableau Server nicht mehr funktioniert. Befristete Lizenzen laufen aus. Siehe Feld "TYP". Besuchen Sie das [Kundenportal](https://customer.tableausoftware.com/) von Tableau, um Lizenzen zu aktualisieren.
- **MAINT EXP**: Gilt nur für unbefristete Legacy-Lizenzen (TYP = "Unbefristet"). Für befristete Lizenzen wird im Feld `N/A` angegeben. "MAINT EXP" zeigt das Datum an, an dem der Wartungsvertrag für die Tableau Server-Bereitstellung ausläuft. Ausführliche Informationen zum Aktualisieren des Produktschlüssels finden Sie unter [Aktualisieren des Ablaufdatums und der Attribute für den Produktschlüssel](https://help.tableau.com/current/server-linux/de-de/license_refresh.htm). Besuchen Sie das [Tableau-Kundenportal](https://customer.tableausoftware.com/), um Ihre Käufe der Wartungslizenzen einzusehen und zusätzliche Wartungslizenzen zu erwerben.
- **UPDATABLE:** Gibt an, ob es sich bei der Lizenz um eine aktualisierbare Abonnementlizenz handelt (`True`/`False`).
- **LBLM**: Gibt an, ob die anmeldungsbasierte Lizenzverwaltung (LBLM) für die Tableau Server-Bereitstellung aktiviert ist (`True`/`False`). Wenn aktiviert, ermöglicht LBLM es Benutzern, sich bei Tableau Server anzumelden, um ihre Instanz von Tableau Desktop oder Prep zu lizenzieren, anstatt einen Produktschlüssel einzugeben. Weitere Information zu LBLM finden Sie unter [Login-basierte Lizenzverwaltung](https://help.tableau.com/current/server-linux/de-de/license_lblm.htm).
- **SERVERMANAGEMENT**: Tableau Server ist für Advanced Management lizenziert (zuvor Server Management Add-on) (`True`/`False`). Weitere Informationen zu Advanced Management finden Sie unter [Über Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server-linux/de-de/itm_intro.htm).

**Hinweis**: Die Lizenzbedingungen für Benutzer mit Creator-, Explorer- oder Viewer-Rolle werden gemäß den Bedingungen der Benutzer-basierten Lizenz (Abonnementlizenz) festgelegt, sofern vorhanden. Demzufolge bietet ein Server, für den nur eine Kern-basierte Lizenz vorliegt, unbeschränkte Benutzer mit Explorer- und Viewer-Rolle sowie Gastzugriff, jedoch keine Benutzer mit Creator-Rolle. Weitere Informationen dazu finden Sie unter [Verwenden rollenbasierter Lizenzen auf einem Server mit kernbasierter Lizenzierung](https://help.tableau.com/current/server-linux/de-de/licensing_migrate_from_core.htm#user-based-with-core).