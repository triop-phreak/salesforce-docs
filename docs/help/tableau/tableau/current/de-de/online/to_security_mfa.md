---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 625dd54af750e82791f01a787b1f0afaaafee8dc6223c4d3db02843601de3136
title: Multi-Faktor-Authentifizierung und Tableau Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_security_mfa.md
canonical_url: https://help.tableau.com/current/online/de-de/to_security_mfa.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a47e5ad5946501f55c672876584ca04187b063b0fe2dfb0318a532b2a85a63b
description: Configure multi-factor authentication (MFA) for Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Multi-Faktor-Authentifizierung und Tableau Cloud

[Als Teil des umfassenderen Salesforce-Ökosystems](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ&siteLang=de) müssen Sie, die Site-Eigentümer, Mechanismen für die Kontosicherheit für sich und Ihre Benutzer konfigurieren. Auf welche Weise Sie Kontosicherheit ermöglichen, hängt davon ab, welche Technologien Ihnen in Ihrer Organisation zur Verfügung stehen. MFA-Authentifizierung ist seit dem 1. Februar 2022 eine Voraussetzung für Tableau Cloud. MFA ist ein effektives Werkzeug, um die Anmeldesicherheit zu erhöhen und Ihr Unternehmen und seine Daten vor Sicherheitsbedrohungen zu schützen. Weitere Informationen finden Sie unter [Häufig gestellte Fragen zur Salesforce Multi-Faktor-Authentifizierung](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ&siteLang=de) in der Salesforce-Hilfe.

Zum Erfüllen der MFA-Anforderung können Sie Ihren SSO-IdP verwenden. Wenn Sie nicht direkt mit einem Identitätsanbieter (Identity Provider, IdP) zusammenarbeiten, können Sie MFA mithilfe der Funktion Tableau mit MFA aktivieren.

**Wichtig:** Wenn Sie sich für die Verwendung von Tableau mit MFA entscheiden, lesen Sie dieses Thema vollständig durch, insbesondere den Abschnitt [Wiedererlangen des Zugriffs auf eine Site, nachdem Sie ausgesperrt wurden](#mfa_lockedout).

## Benutzerkonten und MFA

Multi-Faktor-Authentifizierung (MFA) ist eine sichere Methode zur Authentifizierung von Konten. Dabei müssen Benutzer ihre Identität nachweisen, indem sie beim Anmelden in Tableau Cloud zwei oder mehr separate Informationen („Faktoren“) angeben. Der erste Faktor sind die eindeutigen Informationen, die Ihren Benutzern bekannt sind – ihre Benutzernamen und Kennwörter. Weitere Faktoren sind Verifizierungsmethoden, die Benutzer in ihrem Besitz haben (wie beispielsweise eine Authentifizierungs-App, ein Sicherheitsschlüssel oder ein integrierter Authentifikator).

Durch das Erzwingen mehrerer Faktoren beim Anmelden in Tableau Cloud macht es MFA schwieriger, dass gängige Bedrohungen (wie Phishing-Angriffe und Kontoübernahmen) erfolgreich sind. MFA ist ein effektives Werkzeug zur Verbesserung der Anmeldesicherheit und zum Schutz Ihres Unternehmens und seiner Daten vor Sicherheitsbedrohungen.

> **Empfohlene Methode – SSO mit MFA:** Wenn Sie aktuell den SSO-IdP Ihrer Organisation verwenden, um Ihre Sicherheit mit MFA zu erhöhen, sollten Sie dies weiterhin tun. Wenn dies nicht der Fall ist, konfigurieren Sie Ihre Site für die Verwendung von SSO und aktivieren Sie MFA mit Ihrem SSO-IdP, um die MFA-Anforderungen zu erfüllen. Sie können Ihre Site-Benutzer so konfigurieren, dass diese sich bei Google, Salesforce oder einem SAML-Anbieter authentifizieren.
> 
> **Alternative Methode – Tableau mit MFA**: Wenn Sie nicht direkt mit einem SSO-IdP arbeiten oder wenn Sie TableauID verwenden, können Sie die MFA-Anforderung erfüllen, indem Sie MFA mit Tableau-Authentifizierung aktivieren. Diese Funktion ermöglicht einen zusätzlichen Schritt zur Verwendung einer Verifizierungsmethode, bevor eine erfolgreiche Authentifizierung bei der Site erfolgt.
> 
> Tableau mit MFA unterstützt die folgenden Verifizierungsmethoden:
> 
> - Salesforce-Authentifikator-App
> - TOTP-Authentifikator-Apps (Time-based One-Time Passcode, Zeitbasierter einmaliger Passcode), wie Google Authenticator, Microsoft Authenticator und Authy
> - Sicherheitsschlüssel, die WebAuthn oder U2F unterstützen, wie Yubico YubiKey oder Google Titan Security Key
> - Integrierte Authentifikatoren, einschließlich Touch ID, Face ID und Windows Hello
> - Wiederherstellungscodes (nur als Backup)
> 
> **Wichtig:** Sicherheitsschlüssel, die WebAuthn oder U2F unterstützen, und integrierte Authentifikatoren können bei der Authentifizierung bei Tableau Cloud von Tableau Desktop, Tableau Prep Builder, Tableau Bridge und dem Tableau Content Migration Tool nicht verwendet werden. Wenn eine dieser Verifizierungsmethoden registriert wurde, können Sie (und Ihre Benutzer) sich auf Ihrer Seite Meine Kontoeinstellungen in Tableau Cloud für eine andere Verifizierungsmethode registrieren.
> 
> Einen Vergleich unterstützter Verifizierungsmethoden und Angaben zu den Einsatzanforderungen finden Sie im Thema [Verifizierungsmethoden für die Multi-Faktor-Authentifizierung](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm) in der Salesforce-Hilfe.

## Aktivieren von MFA mit Tableau-Authentifizierung

Wenn Ihre Organisation nicht direkt mit einem SSO-IdP zusammenarbeitet, können Sie die MFA-Anforderung mit der standardmäßigen Authentifizierung „Tableau mit MFA“ erfüllen. Weitere Informationen finden Sie unter [Informationen zur Multi-Faktor-Authentifizierung und Tableau Cloud](https://help.tableau.com/current/online/de-de/security_auth.htm#mfa_requirement).

Wenn Tableau Ihre Site noch nicht so aktualisiert hat, dass Tableau mit MFA erforderlich ist, führen Sie die folgenden Schritte aus, um MFA zu aktivieren. Eine Übersicht über diesen Vorgang finden Sie auch im Video [Durchsetzung der Multi-Faktor-Authentifizierung | Tableau Cloud](https://www.youtube.com/watch?v=U8909ayNKjI) auf YouTube.

1. Melden Sie sich mit Ihren Site-Administrator-Anmeldeinformationen in Tableau Cloud an und wechseln Sie auf die Seite Benutzer.
2. Führen Sie neben dem ersten aufgelisteten Benutzer Folgendes durch:
    
    1. Klicken Sie auf das Menü "Aktionen", wählen Sie "Authentifizierung" und dann Tableau mit MFA aus.
        
        ![Ein Dialogfeld mit Optionen zur Authentifizierung von Benutzern mit oder ohne Multi-Faktor-Authentifizierung.](/tableau/current/de-de/online/de-de/Img/mfa_option_new_sites.png)
    2. Klicken Sie auf Aktualisieren, um die Änderungen zu speichern.
3. Wiederholen Sie Schritt 2 für jeden aufgelisteten Benutzer, einschließlich Site-Administratoren.

Nachdem sich Benutzer mit ihren Tableau-Benutzernamen und -Kennwörtern bei Tableau Cloud angemeldet haben, werden sie aufgefordert, eine unterstützte Verifizierungsmethode auszuwählen. Weitere Informationen über den Benutzerprozess zum Registrieren und Verwalten einer Überprüfungsmethode finden Sie unter [Registrieren für Multi-Faktor-Authentifizierung (MFA)](https://help.tableau.com/current/online/de-de/to_signin.htm#mfa_register_user).

Eine Übersicht über die MFA-Anmeldeerfahrung für Tableau Bridge, tabcmd 2.0 und Tableau REST API finden Sie im Video [Multi-Faktor-Authentifizierung: Nach der Durchsetzung | Tableau Cloud](https://www.youtube.com/watch?v=8qMMEQZgMLM) auf YouTube.

### Best Practices für MFA für Site-Admin-Konten

Wenn Sie für Ihre Benutzer Tableau mit MFA aktivieren, empfehlen wir die folgenden Best Practices für Ihre Site-Admin-Konten:

- **Registrieren Sie mindestens zwei Verifizierungsmethoden:** Registrieren Sie für jedes Site-Administratorkonto mindestens zwei Verifizierungsmethoden, um das Risiko zu verringern, von der Site ausgesperrt zu werden. Beispiel: Nachdem Sie eine primäre Verifizierungsmethode registriert haben, empfehlen wir Ihnen, die Option Wiederherstellungscodes hinzuzufügen, um einen Satz Wiederherstellungscodes als Sicherung zu generieren.
- **Legen Sie mindestens ein Site-Administratorkonto zum Verwalten von Benutzern und MFA fest:** Legen Sie mindestens ein Site-Administratorkonto (Site-Administrator-Ersteller oder Site-Administrator-Interaktor) fest, das über Berechtigungen zum Verwalten von Benutzern und MFA-Einstellungen verfügt. Diese Redundanz kann helfen, Verzögerungen beim Administratorzugriff zu vermeiden, wenn ein anderer Administrator von der Site ausgesperrt ist.

### Verwalten von Verifizierungsmethoden

Sie (und Ihre Benutzer) können die Verifizierungsmethoden auf der Seite Meine Kontoeinstellungen verwalten. Nach einem Klick auf den Link MFA-Verifizierungsmethoden verwalten können Sie zusätzliche Verifizierungsmethoden hinzufügen oder entfernen sowie Wiederherstellungscodes hinzufügen.

![Ein gebogener Pfeil zeigt auf eine Liste mit Verifizierungsmethoden.](/tableau/current/de-de/online/de-de/Img/mfa_manage_methods.png)

### Informationen zu Wiederherstellungscodes – nur zur Notfallsituationen

Um das Risiko zu verringern, ausgesperrt zu werden, empfehlen wir Ihnen (und Ihren Benutzern), die Option Wiederherstellungscodes als Backup nach dem Registrieren für MFA hinzuzufügen. Wiederherstellungscodes, die nur in Notfallszenarien verwendet werden sollten, ermöglichen es Ihnen, sich in Tableau Cloud anzumelden, wenn Sie keinen Zugriff auf Ihre üblichen MFA-Verifizierungsmethoden haben. Wenn Sie die Option „Wiederherstellungscodes“ hinzufügen, wird eine Liste mit zehn einmal verwendbaren Codes generiert, mit denen Sie sich bei Tableau Cloud anmelden können.

**Wichtig:** 

- Da die Codeliste nach dem Hinzufügen der Option „Wiederherstellungscodes“ nicht mehr zugänglich ist, müssen Sie diese Codes sofort kopieren und für Notfälle an einem sicheren Ort aufbewahren.
- Wiederherstellungscodes sind nicht als primäre Verifizierungsmethode gedacht, sondern nur als **Backup**. Sie sollten nur in Notfällen verwendet werden, wenn Sie keinen Zugriff auf Ihre üblichen MFA-Verifizierungsmethoden haben.

### Wiedererlangen des Zugriffs auf eine Site, nachdem Sie ausgesperrt wurden

**Wichtig:** Wir empfehlen Ihnen (und Ihren Benutzern) dringend, die Option "Wiederherstellungscodes" zu registrieren, um zu verhindern, dass Sie von Ihrer Site ausgesperrt werden. Wiederherstellungscodes sollten nur in Notfallszenarien verwendet werden.

Wenn Sie alle Ihre üblichen Verifizierungsmethoden verlieren, müssen Sie Ihre MFA-Verifizierungsmethoden zurücksetzen lassen, um wieder Zugriff auf die Site zu erhalten. Der Vorgang zum Zurücksetzen der MFA-Verifizierungsmethoden hängt von Ihrer Rolle ab und davon, ob Sie zu einer oder mehreren Sites gehören. Wie die nächsten Schritte aussehen, erfahren Sie in der folgenden Tabelle.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ihre Rolle</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Zielbenutzer</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ziel-Site-Mitgliedschaft</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kann MFA zurücksetzen?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Grund oder nächste Schritte</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Site-Administrator</td><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Site-Administrator oder Site-Benutzer</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Einzelne Site</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ja</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Setzen Sie die Verifizierungsmethoden auf der Seite <span class="uicontrol">Benutzer</span> zurück. Weitere Informationen finden Sie weiter unten im Abschnitt <a href="#reset_verifiers" class="xref">Zurücksetzen von Verifizierungsmethoden</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mehrere Sites, derselbe Mandant</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nein</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Site-Administratoren können MFA-Verifizierungsmethoden für Benutzer mit mehreren Sites nicht zurücksetzen. Nur TCM-Cloud-Administratoren können die Verifizierungsmethoden für Benutzer mit mehreren Sites zurücksetzen. Weitere Informationen dazu finden Sie unter <a href="https://help.tableau.com/current/online/de-de/cloud_manager_auth.htm#reset_mfa" class="xref">Zurücksetzen von Verifizierungsmethoden</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mehrere Sites, verschiedene Mandanten</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nein</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Aus Sicherheitsgründen können Site-Administratoren oder TCM-Cloud-Administratoren die Verifizierungsmethoden für Benutzer auf mehreren Mandanten nicht zurücksetzen. Weitere Informationen finden Sie weiter unten im Abschnitt <a href="#reset_verifiers_multi_tenant" class="xref">Informationen zum Zurücksetzen von Verifizierungsmethoden für Benutzer in mehreren Mandanten</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Nur Site-Administrator in Site</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Sie selbst</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Einzelne Site</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Nein</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Wenden Sie sich an Ihren Tableau Account Manager. Weitere Informationen finden Sie unten unter <a href="#reset_verifiers_only_admin" class="xref">Wiedererlangen des Site-Zugriffs als einziger Site-Administrator</a>.</td></tr></tbody></table>

#### Zurücksetzen von Verifizierungsmethoden

Um den Site-Zugriff zu aktivieren, setzen Sie die Verifizierungsmethoden für MFA mit Tableau auf der Benutzerseite in Tableau Cloud zurück.

**Wichtig:** Aus Sicherheitsgründen kann ein Site-Administrator nur die Verifizierungsmethoden eines Benutzers zurücksetzen, der zu einer einzigen Site gehört. Wenn Sie jedoch auch Cloud-Administrator sind, können Sie Tableau Cloud Manager (TCM) verwenden, um [Verifizierungsmethoden von Benutzern auf mehreren Sites zurückzusetzen](https://help.tableau.com/current/online/de-de/cloud_manager_auth.htm#reset_mfa). Wenn Sie keine dieser Anforderungen erfüllen, können Sie sich an den Tableau-Support wenden, um einen Supportfall einzureichen, damit die Verifizierungsmethoden eines Benutzers zurückgesetzt werden. Weitere Informationen finden Sie in dem Knowledge-Artikel [How To Create a Case on Salesforce Help](https://help.salesforce.com/s/articleView?id=000393090&type=1) (So erstellen Sie einen Fall in der Salesforce-Hilfe).

1. Melden Sie sich als Site-Administrator bei Tableau Cloud an.
2. Navigieren Sie zur Benutzerseite und wählen Sie den Benutzer aus, der wieder Zugriff auf die Site erhalten soll.
3. Klicken Sie auf das Menü „Aktionen“ und wählen Sie MFA-Überprüfung zurücksetzen aus.
4. Klicken Sie auf der Profilseite des Benutzers auf die Registerkarte "Einstellungen" und dann auf die Schaltfläche Zurücksetzen von MFA-Verifizierern.  
    **Hinweis:** Damit die Schaltfläche Zurücksetzen von MFA-Verifizierern angezeigt wird, muss die Authentifizierungsmethode des Benutzers auf Tableau mit MFA eingestellt sein.
5. Nachdem die MFA-Verifizierungsmethoden zurückgesetzt wurden, kontaktieren Sie den Benutzer und fordern Sie ihn auf, sich wie unter [Registrieren für Multi-Faktor-Authentifizierung (MFA)](https://help.tableau.com/current/online/de-de/to_signin.htm#mfa_register_user) beschrieben erneut für MFA zu registrieren.

**Hinweis:** Informationen über das Zurücksetzen von Verifizierungsmethoden für Benutzer auf mehreren Sites oder für TCM-Benutzer (Tableau Cloud Manager) finden Sie für Cloud-Manager unter [Zurücksetzen von Verifizierungsmethoden](https://help.tableau.com/current/online/de-de/cloud_manager_auth.htm#reset_mfa).

#### Wiedererlangen des Site-Zugriffs als einziger Site-Administrator

Wenn Sie der einzige Site-Admin sind und alle Ihre üblichen Verifizierungsmethoden für MFA mit Tableau verloren haben, müssen Sie sich an Ihren Tableau Account Manager wenden.

Um wieder Zugriff auf Tableau Cloud zu erhalten, muss Tableau Ihre Identität manuell bestätigen und dann die Verifizierungsmethoden zurücksetzen. Beachten Sie Folgendes, um eine reibungslose Kontowiederherstellung zu gewährleisten:

- Tableau nutzt möglicherweise Informationen aus Ihrem TableauID-Profil (auf [Tableau.com](http://tableau.com/)), um zu überprüfen, wer Sie sind. Daher ist es wichtig, Ihre Profilinformationen (z. B. Ihre Telefonnummer), auf dem neuesten Stand zu halten. Weitere Informationen über das Bearbeiten Ihres TableauID-Profils finden Sie unter [Ändern Ihres Namens, Titels oder Ihrer E-Mail-Adresse in der Tableau-Community](https://community.tableau.com/s/changing-contact-information) auf der Tableau-Community-Website.
- Wenn Sie Premium-Support haben und an einem Wochenende Hilfe benötigen, können Sie einen Tableau-Supportfall einreichen. Weitere Informationen finden Sie in dem Knowledge-Artikel [Submitting a Case From the Webform](https://kb.tableau.com/articles/HowTo/submitting-a-case-from-the-webform?lang=de-de) (Einreichen eines Falls per Webformular).

Weitere Informationen finden Sie in dem Knowledge-Artikel [Tableau Cloud Reset Authenticator for Tableau ID with Multi-Factor Authentication](https://kb.tableau.com/articles/issue/reset-authenticator-for-tableau-id-with-multifactor-authentication?lang=de-de) (Tableau Cloud Reset Authenticator für Tableau-ID mit MFA).

#### Informationen zum Zurücksetzen von Verifizierungsmethoden für Benutzer in mehreren Mandanten

Aus Sicherheitsgründen müssen Sie sich an den Tableau-Support wenden, um die Verifizierungsmethoden für MFA mit Tableau für Benutzer zurückzusetzen, die zu Sites über mehrere Mandanten hinweg gehören.

Um den Tableau-Support zu kontaktieren, folgen Sie den Schritten, die in dem Knowledge-Artikel [Erhalten von Support in der Salesforce-Hilfe](https://help.salesforce.com/s/articleView?id=000393090&type=1) beschrieben sind.