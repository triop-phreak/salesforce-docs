---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c3017573cd64954196af2fc1c40e00b0148abdb868a6f78f2d8030395df5593
title: Anmelden bei Tableau Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_signin.md
canonical_url: https://help.tableau.com/current/online/de-de/to_signin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 872c91863959368558994c7ef420d12b36c260f3594eb595921f816241beeb93
description: Sign in to Tableau Cloud from a browser or Tableau client.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Anmelden bei Tableau Cloud

Sie können sich bei Tableau Cloud von einem Tableau-_Client_ aus anmelden. Beispiele von Clients sind Webbrowser, Tableau Desktop, Tableau Bridge und Tableau Mobile. Sie können sich direkt bei Ihrer Site oder von einer in einer Webseite eingebetteten Tableau-Ansicht anmelden.

In diesem Thema wird die Anmeldung bei einer Tableau Cloud-Site erläutert. Informationen zum Anmelden bei Tableau Cloud Manager als Cloud-Administrator finden Sie unter [Anmelden bei Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_signin.htm).

> [!WARNING]
> 
> **Änderungen bei der Anmeldung für Tableau mit MFA-Benutzern**  
> Seit April 2024 werden Sie nach Eingabe Ihres Benutzernamens auf der Tableau Cloud-Anmeldeseite während des Anmeldevorgangs auf die Anmeldeseite des Tableau-Anbieters weitergeleitet, wo Sie Ihr Kennwort eingeben können. Diese Änderung ermöglicht Ihnen ein nahtloseres Anmeldeerlebnis für andere Produkte und Dienste auf der gesamten Tableau-Plattform. Weitere Informationen finden Sie unter [Für Websites mit Tableau mit MFA](#signin_mfa).

## Optionen und Schritte beim Anmelden

Abhängig davon, wie Ihr Site-Administrator Ihre Tableau Cloud-Site eingerichtet hat, melden Sie sich mit einem der folgenden Verfahren an (die auch als _Authentifizierungstypen_ bezeichnet werden):

- **SSO**
    
    SSO (Single Sign-On, einmaliges Anmelden) bedeutet, dass der Administrator die Tableau Cloud-Site so eingerichtet hat, dass Sie sich mit den gleichen _Anmeldeinformationen_ (Benutzername und Kennwort) anmelden können, die Sie auch bei anderen Anwendungen in Ihrem Unternehmen verwenden.
    
    Bei Verwendung von SSO werden Ihre Anmeldeinformationen außerhalb von Tableau Cloud durch einen externen _Identitätsanbieter_ (IdP) verwaltet. Wenn Sie Ihre Anmeldeinformationen für Tableau Cloud eingeben, erfährt Tableau Cloud von dem Identitätsanbieter, dass Sie ein befugter Benutzer sind.
- **Tableau mit MFA**
    
    Wenn Multi-Faktor-Authentifizierung (MFA) mit der Tableau-Authentifizierung (auch bekannt als TableauID) aktiviert ist, verwenden Sie eine Kombination aus Ihren TableauID-Anmeldeinformationen und einer Verifizierungsmethode, um auf Tableau Cloud zuzugreifen.
    
    Die TableauID-Anmeldeinformationen bestehen aus einer E-Mail-Adresse und einem Kennwort, mit denen Sie auf Ihre Tableau Cloud\-Site zugreifen. Diese Anmeldeinformationen geben Ihnen außerdem Zugriff auf andere Inhalte auf der Tableau-Website (z. B. Whitepaper). Sie können eine Überprüfungsmethode auswählen, nachdem Sie sich für MFA registriert haben. Weitere Informationen finden Sie unter [Registrieren für Multi-Faktor-Authentifizierung (MFA)](#mfa_register_user).
    
    - **Tableau**
        
        Wenn Tableau Ihre Site noch nicht so aktualisiert hat, dass Tableau mit MFA erforderlich ist, können Sie den Tableau-Authentifizierungstyp vorübergehend weiterhin verwenden.

### Woher weiß ich, welcher Anmeldeinformationstyp auf meiner Site genutzt wird?

Wenn Ihre Site für SSO-Anmeldeinformationen eingerichtet ist, werden Sie in der Regel von Ihrem Site-Administrator entsprechend informiert und verwenden denselben Benutzernamen und dasselbe Kennwort wie beim Anmelden bei anderen Programmen in Ihrem Unternehmen.

Wenn Ihre Site nicht für SSO eingerichtet ist, melden Sie sich mit Tableau mit MFA bei Ihrer Site an. In diesem Fall erhalten Sie eine E-Mail-Einladung zur Website. Wenn Sie auf den Link in der E-Mail klicken, können Sie Ihr Kennwort erstellen. Diese E-Mail-Adresse und dieses Kennwort bilden zusammen Ihre TableauID. Dann werden Sie aufgefordert, mindestens eine Überprüfungsmethode zu registrieren, mit der Sie bei jeder Anmeldung Ihre Identität bestätigen können.

Falls Sie sich nicht sicher sind, wie die Site eingerichtet ist oder welche Anmeldeinformationen zu verwenden sind, wenden Sie sich an Ihren Tableau Cloud-Site-Administrator.

### So melden Sie sich an (inklusive Tableau Cloud-URL)

Gehen Sie abhängig davon, von wo Sie sich anmelden, folgendermaßen vor:

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col style="width: 30%;"><col></colgroup><tbody><tr><td><strong>Bei der Anmeldung in:</strong></td><td><strong>Gehen Sie folgendermaßen vor:</strong></td></tr><tr><td>Einem Webbrowser</td><td>Geben Sie die Tableau Cloud-URL in die Adresszeile ein: <strong>https://online.tableau.com</strong></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, um Inhalt zu veröffentlichen oder aufzurufen</td><td>Wählen Sie <span class="uicontrol">Server</span> &gt; <span class="uicontrol">Anmelden</span> aus, und geben Sie die <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>-URL "http://online.tableau.com" ein.</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, um sich bei Tableau Bridge anzumelden</td><td>Wählen Sie <span class="uicontrol">Server</span> &gt;<span class="uicontrol"> Tableau Bridge-Client starten</span> aus.</td></tr><tr><td>Tableau Mobile-App</td><td>Tippen Sie auf <span class="uicontrol">Anmelden</span> und dann auf <span class="uicontrol">Mit Tableau Cloud verbinden</span>.</td></tr></tbody></table>

**Hinweis:** Bei Verwendung von TableauID muss das Netzwerk so konfiguriert sein, dass beim Anmelden über Clientanwendungen der Zugriff auf die erforderlichen Tableau Cloud-Domänen erlaubt wird. Weitere Informationen finden Sie unter [Fehler: Serverzertifikat ist nicht vertrauenswürdig](https://help.tableau.com/current/pro/desktop/de-de/sign_in_server.htm#certificate_error) in der Tableau-Hilfe.

#### Für Sites mit SSO

1. Geben Sie auf der Anmeldeseite von Tableau Cloud Ihre E-Mail-Adresse ein, und klicken Sie auf Anmelden.
    
    Sie werden zum Anmeldeformular für den Identitätsanbieter weitergeleitet, wenn Sie nur zu einer Site hinzugefügt wurden. Geben Sie erneut Ihren Benutzernamen und Ihr Kennwort ein. Der Drittanbieter authentifiziert Sie und leitet Sie wieder zurück zu Tableau Cloud.
2. Wenn Sie zu mehreren Sites mit SSO hinzugefügt wurden, geben Sie den _Uniform Resource Identifier (URI)_ für die Site ein, auf die Sie zugreifen möchten, und klicken Sie dann auf Weiter.
    
    Ab Januar 2022 ist die URI der Site erforderlich, um die Vertraulichkeit der Site zu wahren. Die Site-URI ist der eindeutige Bezeichner für Ihre Tableau Cloud-Site und wird nach der Authentifizierung in der Site-URL angezeigt. Zum Beispiel kann der Name einer Site "Company X" in der URL als `https://us-east-1.online.tableau.com/#/site/companyx` angezeigt werden. Als Site-URI würden Sie „companyx“ eingeben.
    
    Um zu vermeiden, dass Sie sich Ihre Site-URI merken müssen, können Sie Site-URLs in Ihrem Browser mit einem Lesezeichen versehen, um schnell zu dieser Tableau Cloud\-Site umzuleiten und sich dort zu authentifizieren.
    
    ![Anmeldefenster für Tableau Site-URI.](/tableau/current/de-de/online/de-de/Img/to_signin_multisite.png)
    
    **Hinweis:** Wenn Sie sich nicht an die URI der Site erinnern können, klicken Sie auf URI vergessen, und folgen Sie den Anweisungen, um Ihre E-Mail-Adresse zu bestätigen. Innerhalb von fünf Minuten wird nur ein einziger Bestätigungscode verschickt. Prüfen Sie also Ihren Spam-Ordner, wenn Sie keine E-Mail von Tableau sehen. Achten Sie darauf, den Code korrekt einzugeben, da mehrere falsche Versuche dazu führen können, dass der Code abläuft. Nach der Bestätigung werden Sie zu einer Liste von Sites weitergeleitet, die mit Ihrem Benutzernamen verknüpft sind. Sie müssen Ihre E-Mail-Adresse auf diesem Client 30 Tage lang nicht erneut bestätigen.

#### Für Websites mit Tableau mit MFA

Seit April 2024 werden Sie nach Eingabe Ihres Benutzernamens auf der Tableau Cloud-Anmeldeseite während des Anmeldevorgangs auf die Anmeldeseite des Tableau-Anbieters weitergeleitet, wo Sie Ihr Kennwort eingeben können. Diese Änderung ermöglicht Ihnen ein nahtloseres Anmeldeerlebnis für andere Produkte und Dienste auf der gesamten Tableau-Plattform.

**Hinweis:** Wenn beim Zugriff auf Tableau Cloud hinter einer Firewall oder einem Proxy Anmeldeprobleme auftreten, lesen Sie die [Mehrere Fehler beim Zugriff auf Tableau Cloud hinter einer Firewall oder einem Proxy](https://help.salesforce.com/s/articleView?id=001473224&type=1) Weitere Informationen finden Sie im Knowledge-Artikel.

1. Geben Sie auf der [Anmeldeseite von Tableau Cloud](https://online.tableau.com/) Ihre E-Mail-Adresse ein und klicken Sie auf Anmelden. Sie werden zu https://identity.idp.tableau.com/login weitergeleitet.
    
    ![](/tableau/current/de-de/online/de-de/Img/to_sigin_siteSAML_page.png)
2. Geben Sie auf der Seite https://identity.idp.tableau.com/login Ihr Kennwort ein und klicken Sie erneut auf Anmelden. Sie werden zu https://verify.salesforce.com/v1/verify weitergeleitet.
    
    **Hinweis:** Sie können Ihren Benutzernamen auf der Seite https://identity.idp.tableau.com/login nicht ändern. Wenn Sie den falschen Benutzernamen eingegeben haben oder sich nicht anmelden können, gehen Sie zurück zur Seite [Tableau Cloud-Anmeldung](https://online.tableau.com/) und versuchen Sie es erneut.
    
    ![](/tableau/current/de-de/online/de-de/Img/to_signin_tabid_page.png)
3. Um den Anmeldevorgang abzuschließen, befolgen Sie die Anweisungen von Tableau Cloud. Sie werden aufgefordert, Ihre Identität mithilfe der Überprüfungsmethode zu überprüfen, die Sie bei der MFA-Registrierung ausgewählt haben.
    
    Wenn Sie beispielsweise die Salesforce Authenticator-App als Verifizierungsmethode registriert haben, wird die folgende Eingabeaufforderung angezeigt.
    
    ![Auf einem Mobiltelefon wird eine Salesforce-Anmeldung angezeigt, die eine Authentifizierungs-App verwendet.](/tableau/current/de-de/online/de-de/Img/sf_auth_prompt.png)
    
    1. Antworten Sie auf die Aufforderung, indem Sie auf Ihrem Mobilgerät auf die Push-Benachrichtigung tippen.
        
        ![Salesforce-Authentifikator für Tableau.](/tableau/current/de-de/online/de-de/Img/sf_auth_notification.png)
    2. Überprüfen Sie, ob die Anfragedetails korrekt sind, und tippen Sie auf Genehmigen. Nachdem Ihre Identität überprüft wurde, werden Sie zu Ihrer Tableau Cloud\-Website weitergeleitet.
        
        ![Salesforce-Authentifikator für Tableau.](/tableau/current/de-de/online/de-de/Img/sf_auth_approve.png)
    
    **Hinweise:**
    
    - Wenn Sie sich zum ersten Mal bei Tableau Cloud anmelden oder für MFA registrieren möchten, lesen Sie weiter unten den Abschnitt [Registrieren für Multi-Faktor-Authentifizierung (MFA)](#mfa_register_user).
    - Wenn Sie sich bei Tableau Cloud anmelden und nur eine einzige Verifizierungsmethode registriert haben, bei der es sich entweder um den integrierten Authentifikator, den Sicherheitsschlüssel oder Wiederherstellungscodes handelt, werden Sie weitergeleitet, um eine zusätzliche Backup-Verifizierungsmethode zu registrieren.
4. Wenn Ihr Site-Administrator Sie zu mehreren Tableau Cloud-Sites hinzugefügt hat, wählen Sie aus der Liste der verfügbaren Sites eine Site aus, die mit den von Ihnen angegebenen Anmeldeinformationen verknüpft ist.
    
    ![](/tableau/current/de-de/online/de-de/Img/to_signin_sitepicker.png)

### So melden Sie sich ab

Zum Abmelden wählen Sie rechts oben auf einer beliebigen Seite Ihren Anzeigenamen aus und klicken dann auf Abmelden.

![Ein Dropdown-Menü mit ausgewählter Option „Abmelden“.](/tableau/current/de-de/online/de-de/Img/to_signout.png)

Wenn Single Sign-on auf Ihrer Site verwendet wird und kein Link für die Abmeldung angezeigt wird, schließen Sie die Registerkarte oder das Fenster des Browsers. Der Link für die Abmeldung wird nicht angezeigt, wenn Ihre Site und der Identitätsanbieter, der die Benutzerinformationen Ihres Unternehmens verwaltet, nicht für die Unterstützung der einmaligen Abmeldung konfiguriert sind.

## Speichern Ihrer Anmeldeinformationen

Wenn Tableau Cloud Ihren Benutzernamen speichern soll, wählen Sie auf der Anmeldeseite Anmeldedaten speichern aus. Wenn Sie sich das nächste Mal anmelden, gibt Tableau Ihren Benutzernamen ein. Ihr Kennwort müssen Sie jedoch weiterhin eingeben.

Bei Sites mit SSO-Authentifizierung speichert Tableau Ihren Benutzernamen und legt auch eine Standardsite fest. Wenn Sie sich das nächste Mal anmelden, gibt Tableau Ihren Benutzernamen ein und leitet Sie zur Authentifizierung an den IdP weiter, ohne nach dem URI der Site zu fragen.

In beiden Szenarien wird die Standardsite in folgenden Fällen ersetzt:

- Sie melden sich bei einer anderen Tableau Cloud\-Site an und wählen erneut die Anmeldedaten speichern aus.
- Sie verwenden Deep-Links, also URLs, die auf bestimmte Sites verweisen, um auf Tableau Cloud zuzugreifen, und wählen bei der Anmeldung auf dieser Site Anmeldedaten speichern aus.

Damit Tableau Ihre Anmeldeinformationen vergisst, entfernen Sie in Ihrem Webbrowser Cookies.

### Verbundene Clients

Ihr Site-Administrator hat die Möglichkeit, Ihnen zu erlauben, sich von genehmigten Tableau-Clients aus direkt anzumelden. Beispiele für Clients finden Sie in der Einführung zu diesem Thema.

Nachdem Sie sich von einem anerkannten Client aus erfolgreich angemeldet haben, speichert Tableau Ihre Anmeldeinformationen in einem sicheren Token, das sich Ihre Verbindung zu Tableau Cloud merkt. Wenn dieses Token vorhanden ist, können Sie direkt auf Ihre Tableau Cloud-Site zugreifen, ohne sich vorher anmelden zu müssen.

### Löschen gespeicherter Anmeldungen

- Wenn Sie die Verbindung zu Ihrer Site trennen möchten, können Sie sich explizit vom verbundenen Client abmelden. Wählen Sie beispielsweise in Tableau Desktop die Optionsfolge Server > Abmelden aus.
- Um alle vorhandenen Serververbindungen von Tableau Desktop zu löschen, wählen Sie Hilfe > Einstellungen und Leistung > Gespeicherte Serveranmeldungen löschen aus.

**Hinweis:** Site-Administratoren können sichere Token untersagen, in denen Benutzerverbindungen zur Site gespeichert sind.

## Anmelden bei einer eingebetteten Ansicht in Internet Explorer

Wenn Sie eine Webseite öffnen, auf der sich eine eingebettete Ansicht befindet, sehen Sie eine Schaltfläche für die Anmeldung im Rahmen, in dem später die Ansicht angezeigt wird. Wenn Sie Ihre Anmeldeinformationen in Internet Explorer (IE) eingeben und die Schaltfläche für die Anmeldung nicht durch die Ansicht ersetzt wird, verhindern die Sicherheitseinstellungen des Browsers unter Umständen den Zugriff auf die Ansicht.

In IE werden die Zugriffsstufen auf Websites anhand von Sicherheitszonen bestimmt. Damit eingebettete Tableau-Ansichten in IE angezeigt werden, können Sie die aufgerufene Website und die Tableau Cloud-Adressen der richtigen Sicherheitszone hinzufügen.

### Hinzufügen von Webadressen zu IE-Sicherheitszonen

1. Wechseln Sie im Internet Explorer zur Website, die die Tableau-Ansicht enthält.
2. Klicken Sie auf die Schaltfläche Extras, und wählen Sie Internetoptionen.
3. Nehmen Sie die Website auf der Registerkarte Sicherheit wie folgt in die richtige Sicherheitszone auf:
    
    - Wenn sich die Site mit der Tableau-Ansicht intern in Ihrem Unternehmen befindet, wählen Sie Lokales Intranet, und klicken Sie auf Sites und dann auf Erweitert. Falls die Site dort noch nicht aufgeführt wird, tragen Sie sie in die Liste Websites ein.
    - Wenn sich die Site außerhalb Ihres Unternehmens befindet, wählen Sie Vertrauenswürdige Sites, klicken Sie auf Sites, und tragen Sie die Site in die Liste Websites ein.
4. Hinzufügen von Tableau Cloud:
    
    Wählen Sie Vertrauenswürdige Sites, und geben Sie in das Feld Diese Website zur Zone hinzufügen die Adresse \*.online.tableau.com ein.
5. Klicken Sie auf Hinzufügen und dann auf Schließen.

Diese Schritte wurden der Microsoft Windows-Seite [Sicherheitszonen: Hinzufügen oder Entfernen von Websites](http://windows.microsoft.com/de-de/windows/security-zones-adding-removing-websites) entnommen.

**Hinweis:** Mit diesem Link verlassen Sie die Tableau-Website. Bitte beachten Sie: Diese Links zu externen Websites werden so weit wie möglich richtig, aktuell und relevant gehalten. Tableau kann jedoch nicht die Richtigkeit oder Aktualität des Inhalts auf den Seiten dieser externen Anbieter gewährleisten. Bei Fragen zu den Inhalten wenden Sie sich direkt an die externe Website.

## Registrieren für Multi-Faktor-Authentifizierung (MFA)

Um die Kontosicherheit zu gewährleisten, ist die Multi-Faktor-Authentifizierung (MFA) seit dem 1. Februar 2022 eine Anforderung von Tableau Cloud. Um die Anforderung zu erfüllen, wurde möglicherweise die MFA mit Tableau-Authentifizierung aktiviert. Wenn die MFA aktiviert ist, müssen Sie mindestens eine Überprüfungsmethode registrieren, nach der bei jedem Anmelden in Tableau Cloud Ihre Identität bestätigt werden soll. **Hinweis:** Wenn Sie Tableau Desktop oder Tableau Bridge in Verbindung mit Tableau Cloud verwenden, müssen Sie Version 2021.1 und höher ausführen.

MFA ist eine sichere Methode zur Kontoauthentifizierung, die verlangt, dass Sie Ihre Identität nachweisen, indem Sie beim Anmelden in Tableau Cloud zwei oder mehr Verifizierungsinformationen – so genannte „Faktoren“ – angeben. Der erste Faktor ist der Benutzername und das Kennwort, mit denen Sie sich bei Tableau Cloud anmelden (d.h. Ihre TableauID-Anmeldeinformationen). Der weitere Faktor ist ein Code, der von einer Authentifizierungs-Anwendung (wie Salesforce Authenticator) oder einer TOTP-Anwendung (Time-based One-Time Passcode, zeitbasierter Einmalpasscode) eines Drittanbieters generiert wird.

Einen Vergleich unterstützter Verifizierungsmethoden und Angaben zu den Einsatzanforderungen finden Sie im Thema [Verifizierungsmethoden für die Multi-Faktor-Authentifizierung](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm) in der Salesforce-Hilfe.

**Wichtig:**

- In den meisten Fällen handelt es sich bei den Überprüfungsmethoden für Tableau Cloud um mobile Authentifizierungs-Apps, die Sie auf einem Mobilgerät installieren müssen.
- Sicherheitsschlüssel, die WebAuthn oder U2F unterstützen, und integrierte Authentifikatoren können bei der Authentifizierung bei Tableau Cloud **nicht** von **Tableau Desktop**, **Tableau Prep Builder**, **Tableau Bridge** und dem **Tableau Content Migration Tool** verwendet werden.
- Die Option „Wiederherstellungscodes“ steht Ihnen erst nach der Registrierung Ihres ersten Satzes an Verifizierungsmethoden zur Verfügung.

Um sich für MFA anzumelden

1. Melden Sie sich mit Ihrem Benutzernamen und Kennwort bei Tableau Cloud an. Sie werden aufgefordert, sich für MFA zu registrieren.
2. Wählen Sie eine Überprüfungsmethode aus.
    
    Klicken Sie zum Beispiel auf Salesforce Authenticator.
    
    ![Eine Tableau-Seite mit vier Überprüfungsmethoden zur Auswahl.](/tableau/current/de-de/online/de-de/Img/mfa_methods_prompt.png)
3. Folgen Sie den Schritten im Tableau Cloud\-Dialogfeld, um die ausgewählte Überprüfungsmethode mit Ihrem Tableau Cloud\-Konto zu verknüpfen.
    
    Wenn Sie beispielsweise in Schritt 2 die Salesforce Authenticator-Anwendung ausgewählt haben, werden Sie zu folgenden Schritten aufgefordert:
    
    1. Laden Sie auf die kostenlose Salesforce Authenticator-App aus dem App Store oder aus Google Play auf ein iOS- bzw. Android-Mobilgerät herunter und installieren Sie sie.
    2. Öffnen Sie nach Abschluss der App-Installation die App auf dem Mobilgerät und tippen Sie Ein Konto hinzufügen aus.
    3. Geben Sie in Tableau Cloud die aus zwei Worten bestehende Phrase aus der App in das Dialogfeld ein und klicken Sie auf Verbinden.
        
        ![Ein Tableau-Formular mit Anweisungen zum Herstellen einer Verbindung zur Salesforce Authenticator-App.](/tableau/current/de-de/online/de-de/Img/mfa_methods_sfauth_prompt.png)
4. Zum Abschluss des Anmeldevorgangs werden Sie von Tableau Cloud aufgefordert, die Anmeldeanforderung über die Authentifizierungs-App auf dem Mobilgerät zu genehmigen. Indem Sie die Anfrage annehmen, bestätigen Sie Ihre Identität. Anschließend werden Sie auf Ihre Site weitergeleitet.
    
    Wenn Sie beispielsweise die Verifizierung mittels Salesforce Authenticator verwenden, gehen Sie wie folgt vor:
    
    1. Wenn Tableau Cloud Ihnen die folgende Aufforderung anzeigt, antworten Sie auf die Push-Benachrichtigung auf Ihrem Mobilgerät.
        
        ![Ein Telefonbildschirm mit einer Anmeldeseite zur Salesforce Authentificator-App.](/tableau/current/de-de/online/de-de/Img/mfa_desktop_prompt.png)
    2. Überprüfen Sie in der Salesforce-Authentifikator-App, ob die Anforderungsdetails korrekt sind.
    3. Tippen Sie auf Genehmigen. Sie werden auf Ihre Site weitergeleitet.

### Verwalten von Verifizierungsmethoden

Nachdem Sie mit der Verwendung von MFA begonnen haben, können Sie Überprüfungsmethoden verwalten, indem Sie in Tableau Cloud auf der Seite "Meine Kontoeinstellungen" auf den Link MFA-Überprüfungsmethoden verwalten klicken.

Auf dieser Seite können Sie zusätzliche Überprüfungsmethoden, einschließlich Wiederherstellungscodes, hinzufügen oder entfernen Wenn Sie zum Beispiel ein neues Smartphone erhalten, löschen Sie alle Überprüfungsmethoden auf dem alten Smartphone. Wenn Sie Ihre Authenticator-App-Konfiguration nicht kopieren können, indem Sie sie aus einer Sicherung auf Ihrem neuen Smartphone wiederherstellen, müssen Sie noch einmal eine Authenticator-App installieren und registrieren. Weitere Informationen finden Sie unter [Verwalten Ihrer Kontoeinstellungen](https://help.tableau.com/current/pro/desktop/de-de/useracct.htm).

![](/tableau/current/de-de/online/de-de/Img/mfa_methods_manage.png)

### Informationen zu Wiederherstellungscodes – nur zur Notfallsituationen

Um das Risiko zu verringern, ausgesperrt zu werden, empfehlen wir Ihnen, Wiederherstellungscodes als Backup hinzuzufügen, nachdem Sie sich für MFA registriert haben. Wiederherstellungscodes, die nur in Notfallszenarien verwendet werden sollten, ermöglichen es Ihnen, sich in Tableau Cloud anzumelden, wenn Sie keinen Zugriff auf Ihre üblichen MFA-Verifizierungsmethoden haben. Wenn Sie die Option "Wiederherstellungscodes" hinzufügen, wird eine Liste mit zehn einmaligen Codes für Sie generiert, mit denen Sie sich bei Tableau Cloud anmelden können.

**Wichtig:** 

- Da die Wiederherstellungscodeliste nach dem Hinzufügen der Option "Wiederherstellungscodes" nicht mehr zugänglich ist, müssen Sie diese Codes sofort kopieren und an einem sicheren Ort aufbewahren, damit Sie sie in Notsituationen verwenden können.
- Wiederherstellungscodes sollten nicht als primäre Verifizierungsmethode verwendet werden. Stattdessen sollten Wiederherstellungscodes nur in Notfallszenarien verwendet werden, wenn Sie keinen Zugang zu Ihren üblichen MFA-Verifizierungsmethoden haben.

### Wiedererlangen des Zugriffs auf eine Site, nachdem Sie ausgesperrt wurden

**Wichtig:** Wir empfehlen dringend, die Option "Wiederherstellungscodes" hinzuzufügen, um zu verhindern, dass Sie von Ihrer Site ausgesperrt werden. Wiederherstellungscodes sollten nur in Notfallszenarien verwendet werden.

Wenn Sie alle Ihre üblichen MFA-Verifizierungsmethoden verlieren, müssen Sie sich an Ihren Tableau Cloud-Site-Administrator wenden und beantragen, dass Ihre MFA-Verifizierungsmethoden zurückgesetzt werden. Nachdem Ihre MFA-Verifizierungsmethoden zurückgesetzt wurden, befolgen Sie das Verfahren unter [Registrieren für Multi-Faktor-Authentifizierung (MFA)](#mfa_register_user), um sich erneut für MFA zu registrieren.