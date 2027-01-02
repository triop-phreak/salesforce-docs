---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f25c338d395f6c99ec76fdc46bed4a399a3517746e471c31a6228e270221e18
title: Authentifizierung in Tableau Cloud Manager
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/cloud_manager_auth.md
canonical_url: https://help.tableau.com/current/online/de-de/cloud_manager_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f92aa108ff70dd192496d3af6f0bde801fdad975c9cb6102752e094062d1607
description: Configure authentication types and MFA for cloud administrators signing in to Tableau Cloud Manager.
---
[Zum Hauptinhalt springen](#main-content)

# Authentifizierung in Tableau Cloud Manager

Authentifizierung bezieht sich darauf, welche Optionen Cloud-Administratoren zum Anmelden bei Tableau Cloud Manager (TCM) haben und wie sie nach der erstmaligen Anmeldung auf das Tool zugreifen können. Die Authentifizierung prüft die Identität eines Benutzers.

TCM unterstützt mehrere Authentifizierungstypen, die Sie auf der Seite **Einstellungen** konfigurieren können. Die in diesem Thema aufgeführten Konfigurationsschritte beziehen sich nur auf TCM, d. h. die Site-Authentifizierung wird von Site-Administratoren separat konfiguriert.

## Unterstützte Authentifizierungstypen

Tableau Cloud Manager (TCM) unterstützt die folgenden Authentifizierungstypen:

- **SSO:** Wenn Sie externe Authentifizierung für TCM aktivieren, können Sie auswählen, welche Benutzer sich mithilfe von externen Anmeldeinformationen anmelden können und welche Benutzer Tableau-Anmeldeinformationen verwenden sollen. Für TCM können Sie Tableau mit MFA und einen externen Anbieter erlauben, aber für jeden einzelnen Benutzer muss eine Authentifizierung nach einem der beiden Typen festgelegt werden. Optionen für die Benutzerauthentifizierung können Sie auf der Seite „Benutzer“ konfigurieren. Weitere Informationen finden Sie unter [Verwalten von Benutzern mit Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_users.htm).
    
    - **Google:** Wenn in Ihrem Unternehmen Google-Anwendungen verwendet werden, können Sie TCM aktivieren, um Google-Konten für Single Sign-On (SSO) mit MFA über OpenID Connect (OIDC) zu verwenden. Wenn Sie Google-Authentifizierung aktivieren, werden Benutzer auf die Google-Anmeldeseite weitergeleitet, um dort ihre Anmeldeinformationen einzugeben, die bei Google gespeichert werden.
    - **OpenID Connect (OIDC):**Sie können SSO über generisches OIDC aktivieren. Verwenden Sie dafür einen Drittanbieter-IdP (Identitätsanbieter) mit MFA, und konfigurieren Sie die Site zum Herstellen einer vertrauenswürdigen Beziehung mit dem IdP. Beim Aktivieren von OIDC werden Benutzer zur Anmeldeseite des IdPs umgeleitet, wo sie ihre SSO-Anmeldeinformationen eingeben, die bereits beim IdP gespeichert sind. **Hinweis:** Um OIDC-Authentifizierung für TCM zu aktivieren, ist eine separate Einrichtung und App-Integration in Tableau Cloud erforderlich.
    - **Salesforce:** Wenn in Ihrem Unternehmen Salesforce verwendet wird, können Sie TCM aktivieren, um Salesforce-Konten für Single Sign-On (SSO) mit MFA über OpenID Connect (OIDC) zu verwenden. Wenn Sie die Salesforce-Authentifizierung aktivieren, werden die Benutzer auf die Salesforce-Anmeldeseite geleitet, um ihre in Salesforce gespeicherten und verwalteten Anmeldeinformationen einzugeben.
    - **SAML (Security Assertion Markup Language):** Eine weitere Möglichkeit zur Verwendung von SSO ist SAML. Verwenden Sie dafür einen Drittanbieter-IdP (Identitätsanbieter) mit MFA, und konfigurieren Sie die Site zum Herstellen einer vertrauenswürdigen Beziehung mit dem IdP. Beim Aktivieren von SAML werden Benutzer zur Anmeldeseite des IdPs umgeleitet, wo sie ihre SSO-Anmeldeinformationen eingeben, die bereits beim IdP gespeichert sind. **Hinweis:** Um SAML-Authentifizierung für TCM zu aktivieren, ist eine separate Einrichtung und App-Integration in Tableau Cloud erforderlich.
- **Tableau mit MFA:** Dies ist der integrierte und standardmäßige Authentifizierungstyp. Hierbei müssen Benutzer ihre Tableau ID (Benutzername und Kennwort, die bei TCM gespeichert sind) und eine MFA-Authentifizierungsmethode (z. B. eine Authentifizierungs-App oder einen Sicherheitsschlüssel) angeben, um ihre Identität zu bestätigen. Weitere Informationen zu unterstützten MFA-Methoden finden Sie unter [Multi-Faktor-Authentifizierung und Tableau Cloud](https://help.tableau.com/current/online/de-de/to_security_mfa.htm).

> [!IMPORTANT]
> 
> **Wichtig:** Zusätzlich zu den oben beschriebenen Authentifizierungsanforderungen wird empfohlen, dass Sie ein dediziertes Cloud-Administratorkonto einrichten, das für **Tableau mit MFA**\-Authentifizierung konfiguriert ist. Im Falle eines Problems kann ein dediziertes **Tableau mit MFA**\-Konto sicherstellen, dass Sie Zugriff auf TCM haben.

## Authentifizierungsanforderungen

Unabhängig davon, welchen Authentifizierungstyp Sie konfigurieren, ist MFA (Multi-Faktor-Authentifizierung) die standardmäßige und obligatorische Authentifizierungsmethode beim Zugriff auf TCM. MFA stellt sicher, dass Benutzer zusätzlich zu ihren primären Anmeldeinformationen eine zusätzliche Überprüfungsmethode angeben. Dies verbessert die Anmeldesicherheit erheblich und schützt die Daten Ihres Unternehmens.

### Implementieren von MFA

MFA (Multi-Faktor-Authentifizierung) ist ein mehrstufiger Anmeldevorgang, bei dem Benutzer mehr als nur ein Kennwort angeben müssen, um auf ihre Konten zugreifen zu können. MFA kann auf eine von zwei Arten implementiert werden:

- **SSO und MFA (empfohlene Methode):** Um die MFA-Anforderung zu erfüllen, aktivieren Sie MFA bei Ihrem Google-, OIDC-, Salesforce- oder SAML-IdP (Identitätsanbieter).
- **Tableau mit MFA (alternative Methode):** Wenn Sie nicht direkt mit einem SSO-IdP arbeiten, können Sie stattdessen eine Kombination aus 1.) Tableau-mit-MFA-Anmeldeinformationen, die bei Tableau gespeichert werden, und 2.) einer zusätzlichen Überprüfungsmethode aktivieren, bevor Cloud-Administratoren auf TCM zugreifen können. Wir empfehlen Benutzern außerdem, Wiederherstellungscodes als Backup-Überprüfungsmethode nur für Notfälle einzurichten. Weitere Informationen finden Sie unter [Multi-Faktor-Authentifizierung und Tableau Cloud](https://help.tableau.com/current/online/de-de/to_security_mfa.htm).

### Schritt 1: Konfigurieren von Authentifizierung für Tableau Cloud Manager

Gehen Sie wie folgt vor, um Authentifizierung in Tableau Cloud Manager (TCM) zu konfigurieren:

1. Melden Sie sich in Tableau Cloud Manager als Cloud-Administrator an.
2. Navigieren Sie zur Seite Einstellungen.
3. Wählen Sie unter Authentifizierungstypen die Option Zusätzliche Authentifizierungsmethode konfigurieren aus.
4. Wählen Sie in dem Dropdown-Menü Ihren bevorzugten Authentifizierungstyp aus.
    
    ![](/tableau/current/de-de/online/de-de/Img/tcm_auth_type.png)
5. Klicken Sie auf Änderungen speichern.

### Schritt 2: Zuweisen von Authentifizierung zu Cloud-Administratoren

Nachdem Sie TCM-Authentifizierung konfiguriert haben, können Sie Cloud-Administratoren die Authentifizierungsmethode auf der Seite „Benutzer“ zuweisen. Weitere Informationen zum Ändern anderer Benutzerdetails finden Sie unter [Verwalten von Benutzern mit Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_users.htm).

Gehen Sie zum Zuweisen von Authentifizierung wie folgt vor:

1. Melden Sie sich in Tableau Cloud Manager als Cloud-Administrator an.
2. Navigieren Sie auf die Seite Benutzer und wählen Sie die Benutzer aus, bei denen Sie Änderungen vornehmen möchten.
    
    **Hinweis:** Sie können bis zu 50 Benutzer gleichzeitig auswählen. Wenn Sie mehr als 50 Benutzer ändern möchten, importieren Sie eine CSV-Datei mit den gewünschten Änderungen. Weitere Informationen zum Ändern einer großen Anzahl von Benutzern auf einmal finden Sie unter [Hinzufügen mehrerer Benutzer auf einmal](https://help.tableau.com/current/online/de-de/cloud_manager_users.htm#bulk-import-users).
3. Wählen Sie Aktionen > Site-Mitgliedschaft aus.
4. Wählen Sie eine Authentifizierungsmethode in dem Dropdown-Menü „Authentifizierung für Tableau Cloud Manager“ aus.
    
    ![](/tableau/current/de-de/online/de-de/Img/tcm_auth_admin.png)
    
    **Hinweis:** Wenn für die TCM-Authentifizierung ein anderer Authentifizierungstyp als Tableau mit MFA konfiguriert wurde, verwendet TCM beim Hinzufügen eines neuen Tableau Cloud-Administrators standardmäßig den nicht standardmäßigen Authentifizierungstyp. Dies kann jederzeit in der Dropdown-Liste Authentifizierung für Tableau Cloud Manager im Dialogfeld „Site-Mitgliedschaft“ geändert werden (siehe Abbildung oben).
5. Klicken Sie auf Speichern.

## Verwalten von Tableau mit MFA

Als TCM-Cloud-Administrator können Sie Ihre Verifizierungsmethoden für Tableau mit MFA (Multi-Faktor-Authentifizierung) in TCM verwalten und die Verifizierungsmethoden von Tableau mit MFA für andere Cloud-Administratoren und Benutzer für Sites mandantenübergreifend zurücksetzen.

### Verwalten Ihrer Verifizierungsmethoden

Sie können Ihre Verifizierungsmethoden für Tableau mit MFA auf der Seite Meine Kontoeinstellungen verwalten. Nach einem Klick auf den Link MFA-Verifizierungsmethoden verwalten können Sie zusätzliche Verifizierungsmethoden hinzufügen oder entfernen sowie Wiederherstellungscodes hinzufügen.

**Wichtig:** Wir empfehlen dringend, die Option „Wiederherstellungscodes“ zu registrieren, um zu verhindern, dass Sie von dem Mandanten ausgesperrt werden. Wiederherstellungscodes sollten nur in Notfällen verwendet werden.

1. Melden Sie sich in Tableau Cloud Manager als Cloud-Administrator an.
2. Klicken Sie in der oberen rechten Ecke der Seite auf Ihr Profil, und wählen Sie Eigene Kontoeinstellungen aus.
3. Klicken Sie unter „Konto“ auf MFA-Verifizierungsmethoden verwalten.

![Ein gebogener Pfeil zeigt auf eine Liste mit Verifizierungsmethoden.](/tableau/current/de-de/online/de-de/Img/mfa_manage_methods_tcm.png)

### Zurücksetzen von Verifizierungsmethoden

Als Cloud-Administrator sind Sie für Benutzer auf allen Sites des Mandanten verantwortlich. Im Rahmen Ihrer Verwaltungsfähigkeiten können Sie die MFA-Verifizierungsmethoden für andere Cloud-Administratoren, Site-Administratoren und Site-Benutzer auf dem Mandanten zurücksetzen.

Wenn Benutzer von dem Mandanten oder der Site ausgesperrt werden, setzen Sie deren Verifizierungsmethoden für Tableau mit MFA zurück, um den Zugriff auf die Site bzw. den Mandanten wieder zu ermöglichen. Wie die nächsten Schritte aussehen, erfahren Sie in der folgenden Tabelle.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ihre Rolle</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Zielbenutzer</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Zielmitgliedschaft</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kann MFA zurücksetzen?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Grund oder nächste Schritte</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">TCM-Cloud-Administrator</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">TCM-Cloud-Administrator</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Derselbe Mandant</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ja</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Setzen Sie die Verifizierungsmethoden auf der TCM-Seite <span class="uicontrol">Benutzer</span> zurück. Weitere Informationen finden Sie weiter unten unter <a href="#reset-mfa-users" class="xref">Zurücksetzen von Verifizierungsmethoden für Benutzer in Ihrem Mandanten</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Unterschiedliche Mandanten</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nein</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Aus Sicherheitsgründen können Cloud-Administratoren Verifizierungsmethoden für Benutzer mit mehreren Mandanten nicht zurücksetzen. Weitere Informationen finden Sie unter <a href="#reset-mfa-multi-tenant-users" class="xref">Informationen zum Zurücksetzen von Verifizierungsmethoden für Benutzer in mehreren Mandanten</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Site-Administrator oder Site-Benutzer</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Einzelne Site oder mehrere Sites, derselbe Mandant</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ja</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Setzen Sie die Verifizierungsmethoden auf der TCM-Seite <span class="uicontrol">Benutzer</span> zurück. Weitere Informationen finden Sie weiter unten unter <a href="#reset-mfa-users" class="xref">Zurücksetzen von Verifizierungsmethoden für Benutzer in Ihrem Mandanten</a>.</p><p><b>Hinweis:</b> Wenn die Verifizierungsmethode für einen Benutzer auf der Site-Ebene zurückgesetzt wird, der auch Cloud-Administrator ist, werden dadurch die Verifizierungsmethoden für Tableau mit MFA für die Sites, zu denen er gehört, und TCM zurückgesetzt.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mehrere Sites, verschiedene Mandanten</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nein</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Aus Sicherheitsgründen können Cloud-Administratoren Verifizierungsmethoden für Benutzer mit mehreren Mandanten nicht zurücksetzen. Weitere Informationen finden Sie unter <a href="#reset-mfa-multi-tenant-users" class="xref">Informationen zum Zurücksetzen von Verifizierungsmethoden für Benutzer in mehreren Mandanten</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Nur TCM-Cloud-Administrator auf Mandant</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Sie selbst</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Einzelner Mandant</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Nein</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Wenden Sie sich an Ihren Tableau-Support. Um den Tableau-Support zu kontaktieren, folgen Sie den Schritten, die in dem Knowledge-Artikel <a href="https://help.salesforce.com/s/articleView?id=000393090&amp;type=1" target="_blank">Erhalten von Support in der Salesforce-Hilfe</a> beschrieben sind.</td></tr></tbody></table>

#### Zurücksetzen von Verifizierungsmethoden für Benutzer in Ihrem Mandanten

Sie können die Verifizierungsmethoden für Tableau mit MFA auf der Seite Benutzer in TCM zurücksetzen, damit Cloud-Administratoren, Site-Administratoren oder Site-Benutzer wieder Zugriff auf TCM oder auf Sites in Ihrem Mandanten erhalten.

1. Melden Sie sich in Tableau Cloud Manager als Cloud-Administrator an.
2. Navigieren Sie zur Seite Benutzer und wählen Sie den Benutzer aus, der wieder Zugriff auf TCM oder Sites erhalten soll.
3. Wählen Sie im Menü „Aktionen“ die Option MFA-Überprüfung zurücksetzen aus.
4. Klicken Sie im Dialogfeld „MFA-Überprüfung zurücksetzen“ auf die Schaltfläche MFA-Überprüfung zurücksetzen.
    
    **Hinweise:**
    
    - Denken Sie daran, dass die Option zum Zurücksetzen der Verifizierungsmethoden nur dann zur Verfügung steht, wenn _mindestens eine_ der folgenden Bedingungen erfüllt ist:
        
        - Der Benutzer gehört zu einer oder mehreren Sites unter demselben TCM-Mandanten.
        - Der Cloud-Administrator gehört nur zu einem TCM-Mandanten.
    - Beim Zurücksetzen der Verifizierungsmethode für einen Benutzer auf Site-Ebene, der auch Cloud-Administrator ist, wird Tableau durch diesen Vorgang mit MFA-Verifizierungsmethoden für die Sites, zu denen er gehört, und TCM zurückgesetzt.

#### Informationen zum Zurücksetzen von Verifizierungsmethoden für Benutzer in mehreren Mandanten

Aus Sicherheitsgründen müssen Sie sich an den Tableau-Support wenden, um die Verifizierungsmethoden für Tableau mit MFA für Cloud-Administratoren zurückzusetzen, die zu mehreren Mandanten gehören, oder für Benutzer, die zu Sites über mehrere Mandanten hinweg gehören.

Um den Tableau-Support zu kontaktieren, folgen Sie den Schritten, die in dem Knowledge-Artikel [Erhalten von Support in der Salesforce-Hilfe](https://help.salesforce.com/s/articleView?id=000393090&type=1) beschrieben sind.

## Konfigurieren von Authentifizierung für Tableau Cloud-Sites

Site-Authentifizierung kann nur von Site-Administratoren direkt auf der Site-Ebene konfiguriert werden. Wenn Sie ein Cloud-Administrator sind, müssen Sie auch über Site-Administratorrechte verfügen, um Authentifizierungseinstellungen ändern zu können.

Gehen Sie wie folgt vor, um Site-Authentifizierung zu ändern:

1. Melden Sie sich in TCM als Cloud-Administrator an.
2. Navigieren Sie auf die Seite Sites.
3. Klicken Sie auf das Symbol **...** neben der Site, die Sie ändern möchten.
4. Wählen Sie in dem Menü Aktionen den Eintrag Authentifizierungstyp aus, um zu den Authentifizierungseinstellungen der Site zu gelangen. Weitere Informationen über das Konfigurieren von Site-Authentifizierung als Site-Administrator finden Sie unter [Authentifizierung](https://help.tableau.com/current/online/de-de/security_auth.htm).

Wenn Sie kein Site-Administrator sind, wird ein Dialogfeld mit Anweisungen dazu angezeigt, wie Sie die erforderliche Rolle zuweisen. Sie müssen ein Site-Administrator mit der Rolle „Site-Admin Explorer“ oder „Site-Admin Creator“ sein, um mit der Konfiguration der Site-Authentifizierung fortfahren zu können.

![](/tableau/current/de-de/online/de-de/Img/tcm_auth_site_permission.png)

### Zuweisen von Benutzerauthentifizierung für Site-Benutzer

Als Cloud-Administrator können Sie Site-Authentifizierungseinstellungen nicht direkt konfigurieren. Wenn für die Site jedoch mehrere Authentifizierungsmethoden eingerichtet sind, können Sie die Authentifizierung eines Benutzers für eine Site auf der Seite „Benutzer“ von Tableau Cloud Manager ändern. Weitere Informationen finden Sie unter [Verwalten der Site-Mitgliedschaft von Benutzern](https://help.tableau.com/current/online/de-de/cloud_manager_users.htm#manage-site-membership).