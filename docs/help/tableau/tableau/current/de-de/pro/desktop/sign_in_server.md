---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d6b7744234ff3b823b064e6cb205de49a6f8cd39aa4275d33e871bb289c1cd4
title: Anmelden bei Tableau Server oder Tableau Online
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/sign_in_server.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/sign_in_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f7687feca0322e90566c9ae7f97cba554ec21cedbcbdb691e1dd7cfb2f865a3
description: Sign in to Tableau Server or Tableau Cloud from Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Anmelden bei Tableau Server oder Tableau Cloud über Tableau Desktop

Sie müssen sich anmelden, um auf Inhalte in Tableau Server oder Tableau Cloud zugreifen zu können.

**Hinweis:** Sie können sich nicht mit der Tableau Desktop Free Edition bei Tableau Server oder Tableau Cloud anmelden.Weitere Informationen zur Free Edition finden Sie unter [Vergleich von Tableau Desktop Public Edition, Free Edition und Professional Edition nach den Features](https://help.tableau.com/current/pro/desktop/de-de/desktop_comparison.htm "Link zum Hilfethema zu Desktop-Editionen").

## Anmelden über Tableau Desktop

> [!TIP]
> 
> **Tipp**: Das Menü „**Server**“ gilt sowohl für Tableau Cloud als auch für Tableau Server.

### Anmelden bei Tableau Cloud über Tableau Desktop

1. Wählen Sie in Tableau Desktop**Server** > **Anmelden** aus.Klicken Sie unten links auf **Tableau Cloud**.
    
    ![Ein Tableau Server-Anmeldefenster mit Feldern für Serveradresse, Benutzername und Kennwort.Das Dropdown-Menü „Schnellverbindung“ ist geöffnet und die Serveradresse ist hervorgehoben.](/tableau/current/de-de/pro/desktop/de-de/Img/online_quickconnect.png)
2. Wenn Ihre Site für die Verwendung der Tableau-Authentifizierung eingerichtet ist, geben Sie Ihren Benutzernamen (E-Mail-Adresse) und Ihr Kennwort ein, die Sie für Tableau Cloud verwenden, und klicken Sie dann auf Anmelden.
    
    Wenn die Multi-Faktor-Authentifizierung (MFA) mit der Tableau-Authentifizierung aktiviert ist, werden Sie aufgefordert, Ihre Identität mithilfe der Verifizierung zu überprüfen, die Sie während des MFA-Registrierungsprozesses ausgewählt haben.Nachdem Sie Ihre Identität verifiziert haben, werden Sie zu Ihrer Site weitergeleitet.
    
    **Hinweise:** 
    
    - Wenn Sie sich zum ersten Mal bei Tableau Cloud anmelden oder sich für MFA registrieren, lesen Sie [Registrieren für die Multi-Faktor-Authentifizierung](https://help.tableau.com/current/online/de-de/to_signin.htm#mfa_register_user).
    - Sie müssen Tableau Desktop 2021.1 und höher ausführen, um MFA mit der Tableau-Authentifizierung verwenden zu können.
    - Sie können sich nicht über Tableau Desktop bei Tableau Cloud Manager (TCM) anmelden.
3. Wenn Sie auf mehrere Sites Zugriff haben, wählen Sie diejenige aus, die Sie verwenden möchten.
    
    ![Eine Tableau Cloud-Anmeldeseite mit einem Benutzernamen, einem Dropdown-Menü zur Site-Auswahl und einer Anmeldeschaltfläche.](/tableau/current/de-de/pro/desktop/de-de/Img/online_signin.png)

### Anmelden bei Tableau Server über Tableau Desktop

1. Wählen Sie in Tableau DesktopServer > Anmelden aus.Geben Sie den Namen oder die Adresse des Tableau Servers ein, und klicken Sie dann auf Verbinden.
    
    ![Tableau Server-Anmeldefenster mit einem Serveradressfeld, einer Schaltfläche „Verbinden“ und einer Schaltfläche „Abbrechen“](/tableau/current/de-de/pro/desktop/de-de/Img/desktopserversignin.png)
2. Führen Sie einen der folgenden Schritte aus, je nachdem, ob Ihr Tableau Server für [Identitätspools](https://help.tableau.com/current/server-linux/de-de/identity_pools.htm) konfiguriert ist:
    
    - Geben Sie Ihren Benutzernamen und das Kennwort ein, und klicken Sie dann auf Anmelden.Wenn Sie auf mehrere Sites Zugriff haben, wählen Sie diejenige aus, die Sie verwenden möchten.Sie können auch den Namen der Website eingeben und danach suchen.
        
        ![Der Tableau-Anmeldebildschirm mit Feldern für Benutzernamen und Passwort.](/tableau/current/de-de/pro/desktop/de-de/Img/idpools_no_landing_page.png)
    - Wählen Sie auf der Zielseite von Tableau Server die für Sie zutreffende Anmeldeoption aus, geben Sie Ihren Benutzernamen und Ihr Kennwort ein und klicken Sie dann auf Anmelden.
        
        ![Die Zielseite zur Tableau-Anmeldung mit separaten Anmeldeoptionen für Generalunternehmer und Berater.](/tableau/current/de-de/pro/desktop/de-de/Img/idpools_landing_page.png)

## Automatisches Aufrechterhalten der Verbindung zwischen Tableau Desktop und Tableau Cloud oder Tableau Server

Wenn Sie sich mit Tableau Cloud oder Tableau Server verbinden, bleibt Tableau Desktop über Sitzungen hinweg angemeldet, solange Sie sich nicht abmelden.Beim nächsten Start von Tableau Desktop werden Sie automatisch bei der letzten Verbindung angemeldet.Sie können ganz einfach zu anderen verfügbaren Server- und Siteverbindungen wechseln.

Sie können den Server und die Site, bei denen Sie angemeldet sind, sowie den Benutzer, als der Sie angemeldet sind, an zwei Stellen anzeigen:

- Im **Server**\-Menü wird angezeigt, bei welchem Server und welcher Site Sie angemeldet sind.Unter Abmelden (Benutzername) wird angezeigt, als welcher Benutzer Sie angemeldet sind.
    
    ![Ein Tableau Server-Menü mit Optionen zum Öffnen einer Arbeitsmappe, Veröffentlichen von Daten, Abmelden und mehr.Das Menü zeigt außerdem den aktuellen Anmeldestatus des Benutzers an.](/tableau/current/de-de/pro/desktop/de-de/Img/qs_connecteddesktop_2.png)
- Diese Informationen finden Sie auch in der Statusleiste.Zeigen Sie mit der Maustaste auf den Benutzernamen, um den aktuellen Server und die aktuelle Site anzuzeigen.

### Wechseln zwischen Servern und Sites

Klicken Sie zum Wechseln zwischen Servern im Server\-Menü auf Bei anderem Server anmelden, und geben Sie den Servernamen und Ihre Anmeldeinformationen ein.

Haben Sie Zugriff auf mehrere Seiten, klicken Sie im Server\-Menü auf Bei anderer Site anmelden.Diese Option ist nur für Tableau Server\-Sites verfügbar.

![In einem Fenster wird ein bei einem Tableau-Server angemeldeter Benutzer angezeigt, um ihm die Möglichkeit zu bieten, sich bei einem anderen Server anzumelden oder sich abzumelden.](/tableau/current/de-de/pro/desktop/de-de/Img/qs_connecteddesktop_3.png)

### Abmelden oder Löschen aller gespeicherten Verbindungen

Wenn Sie sich bei einem Server und einer Site anmelden, speichert Tableau Desktop Ihre Anmeldeinformationen in einem sicheren Token, der Ihre Verbindung speichert.Nachdem dieser Token vorhanden ist, können Sie direkt auf den Server zugreifen, ohne sich vorher anzumelden.

Klicken Sie auf Server > Abmelden, um Ihre Anmeldeinformationen aus der aktuellen Verbindung zu löschen.Um alle vorhandenen Serververbindungen zu löschen, wählen Sie Hilfe > Einstellungen und Leistung > Gespeicherte Serveranmeldungen löschen aus.

![Ein Menü mit Optionen zum Löschen gespeicherter Serveranmeldungen und Deaktivieren automatischer Produktaktualisierungen.](/tableau/current/de-de/pro/desktop/de-de/Img/qs_connecteddesktop_4.png)

Wenn Serveranmeldungen niemals gespeichert werden sollen, dann kann ein Tableau Server-Administrator die Servereinstellung dahingehend ändern, dass die verbundenen Clients nicht zugelassen werden.Diese Einstellung wirkt sich auch auf andere Tableau-Clients wie Tableau Mobile aus.Weitere Informationen finden Sie in der Tableau Server-Hilfe unter [Authentifizierung für verbundene Geräte](https://help.tableau.com/current/server/de-de/help.htm#devices_connected_credentials.htm).

### Fehlerbehebung

#### Fehler: Serverzertifikat ist nicht vertrauenswürdig

Wenn Sie sich in Tableau Cloud von Tableau Desktop aus mit Tableau-Anmeldeinformationen (TableauID) anmelden, kann der folgende Fehler auftreten:

„_Serverzertifikat ist nicht vertrauenswürdig._“

Dieses Problem kann auftreten, wenn das lokale Netzwerk nicht so konfiguriert ist, um Zugriff auf die erforderlichen Tableau Cloud-Domänen zu erlauben.Um dieses Problem zu beheben, wenden Sie sich an Ihren Site-Administrator, um das Netzwerk so zu konfigurieren, dass die erforderlichen Domänen für Tableau Cloud-Browserzugriffe zulässig sind.Eine vollständige Liste der erforderlichen Domänen finden Sie unter [Erforderliche Adressen, Proxys und Ports](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_proxy.htm) im Bereitstellungshandbuch für Tableau Desktop und Tableau Prep.

## Wechseln von Benutzerkonten von Tableau Desktop (nur Kerberos-Authentifizierung)

Wird Tableau Desktop in Ihrer Organisation mit Kerberos-Authentifizierung verwendet, und schlägt dieser Vorgang fehl, werden Sie zum Eingeben eines Benutzernamens und eines Kennworts aufgefordert.Führen Sie diese Schritte aus, um sich zu Testzwecken als anderer Benutzer anzumelden:

1. Wählen Sie im Servermenü die Option Benutzer wechseln aus.
    
    ![Tableau Server-Menü mit hervorgehobener Option „Benutzer wechseln“.](/tableau/current/de-de/pro/desktop/de-de/Img/examples_tableauserver5.png)
2. Geben Sie im Tableau Server-Dialogfeld "Anmelden" den neuen Benutzernamen und das neue Kennwort ein.

Um sich später mit Ihren herkömmlichen Anmeldeinformationen anzumelden, wählen Sie Server > **Zu eigenem Benutzer wechseln**.

![Tableau Server-Menü mit hervorgehobener Option „Zu eigenem Benutzer wechseln“.](/tableau/current/de-de/pro/desktop/de-de/Img/examples_tableauserver4.png)

## Anmelden in Tableau Cloud oder Tableau Server direkt

Der Zugriff über einen Browser auf Ihre Tableau Cloud- oder Tableau Server-Site kann je nach der Einrichtung in Ihrer Organisation variieren.Möglicherweise müssen Sie die URL für Ihre Site oder Ihren Server (z. B. online.tableau.com oder https://mytableauserver) aufrufen, oder Sie nutzen einen Single Sign-On-Dienst.

### Anmelden mit einem anderen Benutzerkonto in einem Browser

Wenn Sie beim falschen Konto angemeldet sind, können Sie zu einem anderen wechseln.

1. Klicken Sie in der oberen rechten Ecke der Seite auf Abmelden.
    
    ![Abmeldeoption](/tableau/current/de-de/pro/desktop/de-de/Img/useracct_menus.png)
    
    **Hinweis**: Falls im Benutzermenü von Tableau Server nicht der Befehl Abmelden aufgeführt wird, müssen Sie sich über die Benutzeroberfläche des externen Identitätsanbieters (Identity Provider, IdP) Ihrer Organisation abmelden.Weitere Informationen erhalten Sie von Ihrem Administrator.
2. Geben Sie Ihren Benutzernamen und das Kennwort ein, und klicken Sie dann auf Anmelden.
    
    ![Der Tableau-Anmeldebildschirm.](/tableau/current/de-de/pro/desktop/de-de/Img/sign_in.png)

### Anmelden bei einer bestimmten Site in einem Browser (nur Tableau Server)

Wenn Sie Mitglied mehrerer Sites sind, werden Sie bei der Anmeldung am Server aufgefordert, eine Site auszuwählen.Klicken Sie entweder auf einen angezeigten Site-Namen oder suchen Sie nach einem Namen, um in einer Liste mit entsprechenden Sites eine Auswahl zu treffen.

![Tableau-Site-Suche.](/tableau/current/de-de/pro/desktop/de-de/Img/site_login_1.png)

Der Name der aktuellen Website wird im Site Picker angezeigt.

![Site-Name im Site-Menü](/tableau/current/de-de/pro/desktop/de-de/Img/site_menu_user_ex.png)