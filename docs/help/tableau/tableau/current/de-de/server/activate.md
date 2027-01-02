---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a338b9b5e4840c907a3b1be5148147087d9c4b37ff0ae68e0d2a36ca42d3d3f2
title: Aktivieren und Registrieren von Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/activate.md
canonical_url: https://help.tableau.com/current/server/de-de/activate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f85e1378911fd5eecdd56127d52a3ae38ebe732bf0533e92e4b1fab0a1e6cf6
description: Activate and register Tableau Server with a product key to enable it and assign user license levels.
---
[Zum Hauptinhalt springen](#main-content)

# Aktivieren und Registrieren von Tableau Server

Bevor Sie Tableau Server verwenden können, müssen Sie die Anwendung aktivieren und registrieren.

Tableau Server erfordert mindestens einen Product Key, der sowohl den Server aktiviert als auch die Anzahl von Lizenzebenen angibt, die Benutzern zugewiesen werden können. Sie können über das [Kundenportal](https://customer.tableau.com/) auf Ihre Produktschlüssel zugreifen.

Informationen dazu, wie Sie Tableau Server auf einem Computer aktivieren, der offline ist, finden Sie im Abschnitt [Offline-Aktivieren von Tableau Server](https://help.tableau.com/current/server/de-de/activate_off.htm). Informationen, wie Sie weitere Produktschlüssel zum Erweitern der Kapazität einer vorhandenen Tableau Server\-Installation hinzufügen, finden Sie unter [Erweitern der Kapazität von Tableau Server](https://help.tableau.com/current/server/de-de/capacity_add.htm).

## Voraussetzungen

Bevor Sie mit den in diesem Thema beschriebenen Vorgehensweisen fortfahren, sollten Sie die unter [Installieren und Konfigurieren von Tableau Server](https://help.tableau.com/current/server/de-de/install_config_top.htm) beschriebenen Voraussetzungen erfüllen:

- [TSM installieren](https://help.tableau.com/current/server/de-de/setup.htm)
- TSM verwendet Port 8850. Wenn Sie eine lokale Firewall verwenden, öffnen Sie Port 8850.
- [Konfigurieren von Product Key-Vorgängen mit Forward-Proxy](https://help.tableau.com/current/server/de-de/activate_proxy.htm)

1. Wenn der Computer, auf dem Sie Tableau Server installieren, so konfiguriert wurde, dass er die Verbindung zum Internet über einen Forward-Proxy herstellt, führen Sie vor dem Fortfahren die im Abschnitt [Konfigurieren von Product Key-Vorgängen mit Forward-Proxy](https://help.tableau.com/current/server/de-de/activate_proxy.htm) beschriebenen Schritte aus.
2. [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server/de-de/sign_in_tsm.htm).
    
    Das von Ihnen verwendete Konto muss über Administratorrechte auf dem Computer verfügen, auf dem TSM installiert ist
3. Geben oder fügen Sie Ihren Lizenzschlüssel auf der Seite **Aktivieren** ein und klicken Sie dann auf **Lizenzschlüssel aktivieren**.
    
    **Hinweis:** In Versionen vor 2023.3.0 wird eine Option zum Aktivieren einer Testlizenz angezeigt. Diese Option wurde ab Version 2023.3.0 eingestellt (entfernt). Um mehr über die Möglichkeiten zum Ausprobieren von Tableau Server zu erfahren, wenden Sie sich an Ihren Kundenbetreuer.
    
    Nachdem Ihr Produktschlüssel aktiviert wurde, wird er unter **Aktivierte Produktschlüssel** angezeigt.
    
    ![Ein Tableau Server-Aktivierungsbildschirm mit einem Feld zur Eingabe des 20-stelligen Lizenzproduktschlüssels.](/tableau/current/de-de/server/de-de/Img/install_01_activate.png)
4. Um einen weiteren Produktschlüssel zu aktivieren, überschreiben Sie den gerade eingegebenen Schlüssel, um den neuen Produktschlüssel hinzuzufügen, und klicken Sie dann auf Produktschlüssel aktivieren. Nachdem Ihr Produktschlüssel aktiviert wurde, wird er unter Aktivierte Produktschlüssel angezeigt. Fügen Sie auf diese Weise weitere Produktschlüssel hinzu, bis Sie fertig sind.
5. Wenn Sie mit der Aktivierung der Produktschlüssel fertig sind, klicken Sie auf Weiter.
    
    **Hinweis:** Wenn die von Ihnen aktivierten Produktschlüssel nicht über die erforderliche Kapazität verfügen, z. B. nicht genügend Kerne oder nur einen Produktschlüssel für die Viewer-Rolle haben, zeigt Tableau Services Manager das Dialogfeld Nicht ausreichend Lizenzen angewendet an. Klicken Sie auf Weiteren Produktschlüssel aktivieren, um einen weiteren Produktschlüssel hinzuzufügen und die Kapazität Ihrer Tableau Server-Installation zu erhöhen.
    
    ![Eine Benachrichtigung, dass die Aktivierung der Produktschlüssel für die Tableau Server-Bereitstellung nicht ausreicht.](/tableau/current/de-de/server/de-de/Img/install_01_insufficient_product_keys.png)
6. Geben Sie auf der Seite Registrieren Ihre Informationen in die Felder ein und klicken Sie auf Registrieren.
    
    ![Registrierungsschritt des Tableau Server-Aktivierungsassistenten mit den erforderlichen Feldern zum Ausfüllen von Kontaktinformationen, Unternehmensinformationen und regionalen Details.](/tableau/current/de-de/server/de-de/Img/install_02_register.png)

### Konfiguration für Forward-Proxy

Wenn der Computer, auf dem Sie Tableau Server installieren, so konfiguriert wurde, dass er die Verbindung zum Internet über einen Forward-Proxy herstellt, führen Sie vor dem Fortfahren die im Abschnitt [Konfigurieren von Product Key-Vorgängen mit Forward-Proxy](https://help.tableau.com/current/server/de-de/activate_proxy.htm) beschriebenen Schritte aus.

### Aktivieren von Tableau Server

Zum Aktivieren von Tableau Server für die Verwendung in Produktionsumgebungen benötigen Sie einen Product Key.

Um einen Product Key zu aktivieren, führen Sie folgenden Befehl aus:

```
tsm licenses activate -k <product key>
```

Um eine Zwei-Wochen-Testversion zu aktivieren, führen Sie folgenden Befehl aus:

```
tsm licenses activate -t
```

Wenn Sie Tableau nicht aktivieren können und beispielsweise den folgenden Fehler erhalten:

License Server not available

Weitere Informationen finden Sie unter [Offline-Aktivieren von Tableau Server](https://help.tableau.com/current/server/de-de/activate_off.htm).

**Was geschieht, wenn ich beim Versuch, TSM-Befehle auszuführen, eine Fehlermeldung "Zugriff verweigert" bekomme?**

Stellen Sie sicher, dass das von Ihnen verwendete Konto auf dem Windows-Computer, auf dem Sie Tableau Server installieren, ein Mitglied der lokalen Administratorgruppe ist.

### Registrieren von Tableau Server

Nach der Aktivierung müssen Sie Tableau Server registrieren. Dazu können Sie eine Registrierungsdatei erstellen und als Option mit dem Befehl `tsm register` übergeben.

1. Erzeugen Sie eine Vorlage, die Sie bearbeiten können, indem Sie den folgenden Befehl ausführen:
    
    `tsm register --template > /path/to/<registration_file>.json`
2. Bearbeiten Sie die Vorlagendatei, um Ihre ausgefüllte Registrierungsdatei zu erstellen.
    
    Nachfolgend sehen Sie ein Beispiel für eine Registrierungsdatei im erforderlichen Format:
    
    ```
    {
        "first_name" : "Andrew",
        "last_name" : "Smith",
        "phone" : "311-555-2368",
        "email" : "andrew.smith@mycompany.com",
        "company" : "My Company",
        "industry" : "Finance",
        "company_employees" : "500",			
        "department" : "Engineering",
        "title" : "Senior Manager",
        "city" : "Kirkland",
        "state" : "WA",
        "zip" : "98034",
        "country" : "United States",
        "opt_in" : "false",
        "eula" : "accept"
    }
    ```
    
    **Hinweise:**
    
    - Das Feld `opt_in` gibt an, ob Sie damit einverstanden sind, Marketingmitteilungen von Tableau zu erhalten. Für viele Länder lautet der Standardwert `false`. Länderspezifische Gesetze können sich auf die Standardeinstellung für dieses Feld auswirken. Weitere Informationen finden Sie in der [Datenschutzerklärung](https://www.salesforce.com/ap/company/privacy/) auf der Salesforce-Website.
    - Das Feld `eula` gibt an, dass Sie die Lizenzvereinbarung für Endbenutzer (EULA) akzeptieren. Der Standardwert lautet `accept`. Um Tableau Server verwenden zu können, müssen Sie die EULA akzeptieren. Wenn Sie nicht akzeptieren, können Sie Tableau Server nicht ausführen.
3. Übermitteln Sie die Datei nach der Speicherung der Änderungen in der Datei mit der Option `--file`, um Tableau Server zu registrieren:
    
    `tsm register --file /path/to/<registration_file>.json`
    
    Beispiel:
    
    `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`

Wenn Sie einen Produktschlüssel für Data Management oder Advanced Management haben, müssen Sie diesen Schlüssel aktivieren, um die zusätzliche Funktionalität nutzen zu können. Produktschlüssel für diese Lizenzen sollten nur aktiviert werden, nachdem mindestens ein Produktschlüssel für die Kapazität auf dem Server aktiviert wurde.

- Lizenzinformationen zu Tableau Datenmanagement finden Sie unter [Lizenzieren von Datenmanagement](https://help.tableau.com/current/server/de-de/dm_license.htm).
- Für Lizenzinformationen zu Tableau Advanced Management, siehe [Über Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server/de-de/itm_intro.htm).

## Nächster Schritt

- [Konfigurieren der Einstellungen für den ursprünglichen Knoten](https://help.tableau.com/current/server/de-de/config_general.htm)

## Andere Artikel in diesem Abschnitt