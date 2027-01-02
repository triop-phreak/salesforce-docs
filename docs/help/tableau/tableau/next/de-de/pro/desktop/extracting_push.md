---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 936ccf9307431a56c7d17433a6d36a1576c0c646f6e0dd0da3898eaa94ff2a0d
title: Aktualisieren von Extrakten auf Tableau Server
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/extracting_push.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/extracting_push.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce6398a17c36af883ad8760e9e1bcc67c48cda4376444e89d05d9327deccb068
description: Update extract data sources published to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren von Serverdatenquellen mit Extrakten

Sie haben die folgenden Optionen zur Aktualisierung von Extrakt-Datenquellen, die in Tableau Server oder Tableau Cloud veröffentlicht werden:

- **Option 1:** Sie können die Datenquelle oder die Arbeitsmappe hinzufügen, über die die Verbindung zu einem Aktualisierungszeitplan in Tableau Server oder Tableau Cloud hergestellt wird (nur Cloud-basierte Datenquellen).
- **Option 2:** Sie können die Datenquelle in Tableau Desktop aktualisieren und dann erneut veröffentlichen.
- **Option 3:** Sie können die Datenquelle in Tableau Server oder in Tableau Cloud von Tableau Desktop aus hinzufügen oder aktualisieren, ohne zuvor den Extrakt in Tableau Desktop hinzuzufügen oder zu aktualisieren.

Nachfolgend wird Option 3 beschrieben.

## Aktualisieren von Tableau Server- oder Tableau Cloud\-Extrakten in Tableau Desktop

Bevor Sie versuchen, eine Extraktdatenquelle in Tableau Server oder Tableau Cloud zu aktualisieren, müssen Sie sich zuvor vergewissern, dass Tableau Desktop mit einer veröffentlichten Datenquelle verbunden ist. Mithilfe des Tableau Server-Symbols neben dem Namen der Datenquelle im Datenbereich können Sie überprüfen, dass Tableau Desktop mit einer veröffentlichten Datenquelle verbunden ist:

![Beispiel einer Superstore-Datenquelle auf dem Server.](/tableau/next/de-de/pro/desktop/de-de/Img/DataSourceOnServer.png)

Gehen Sie folgt vor, um die veröffentlichte Datenquelle zu aktualisieren:

1. Klicken Sie in Tableau Desktop mit der rechten Maustaste (Ctrl-Mausklick auf einem Mac) auf die Datenquelle im Datenbereich.
2. Wählen Sie Tableau-Datenserver und dann eine der folgenden Optionen aus:

- Bearbeiten des Server- und Site-Pfads
    
    Wenn Sie den Speicherort der Datenquelle in Tableau Server oder Tableau Cloud geändert haben, wählen Sie diese Option, um Tableau Desktop auf den neuen, korrekten Speicherort zu verweisen.
- Aus Quelle aktualisieren
    
    Aktualisiert den Extrakt (vollständig oder inkrementell) mit den Originaldaten.
    
    Dieser Befehl ist nur für Extrakte verfügbar, die eine Verbindung zu den Originaldaten enthalten. Wenn Sie direkt eine Verbindung zu einer Extraktdatei (.hyper) hergestellt und diese dann veröffentlicht haben, ist die Verbindung zu den Originaldaten nicht enthalten und diese Option daher nicht verfügbar.
- Aus Datenquelle anhängen
    
    Aktualisiert den Extrakt von einer anderen geöffneten (und kompatiblen) Datenquelle. Wenn Sie direkt eine Verbindung zu einer Extraktdatei (.hyper) hergestellt und diese dann veröffentlicht haben, ist die Verbindung zu den Originaldaten nicht enthalten und diese Option daher nicht verfügbar.

**Hinweis:** Wenn die Option "Tableau-Datenserver" angezeigt wird, die Befehle im Untermenü jedoch nicht verfügbar sind, ist die Datenquelle auf dem Server zwar vorhanden, jedoch nicht als Extrakt.

Ein Extrakt auf Tableau Server kann auch mit einem Befehlszeilenprogramm aktualisiert werden. Weitere Informationen finden Sie unter [Befehlszeilenprogramm für die Tableau-Datenextraktion](https://help.tableau.com/v0.0/pro/desktop/de-de/extracting_TDE.htm).