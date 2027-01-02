---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dfd0b9986ed144484de29a08918d533f6f8a9a3d2fb94a37afee8ce08db5e199
title: Hinzufügen, Umbenennen, Löschen und Aktivieren von Sites
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/cloud_manager_sites.md
canonical_url: https://help.tableau.com/current/online/de-de/cloud_manager_sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8e5c816d1e74bc2b87c424ce481057bf9dc3402749e7a282eb501289a5e61d5
description: Add, rename, delete, and activate Tableau Cloud sites in Tableau Cloud Manager.
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen, Umbenennen, Löschen und Aktivieren von Sites

In Tableau Cloud Manager (TCM) entsprechen die Sites, die Sie verwalten, den Tableau Cloud-Sites in Ihrem Unternehmen. Standardmäßig enthält ein Mandant bis zu 3 Sites. Diese Kapazität erhöht sich jedoch bei unterschiedlichen Lizenztypen – bis zu 10 Sites mit einer [Enterprise](https://help.tableau.com/current/online/de-de/to_tab_enterprise_features.htm)\-Lizenz und maximal 50 mit einer [Tableau+](https://help.tableau.com/current/online/de-de/to_tab_plus_features.htm)\-Lizenz.

**Hinweis:** Kunden des Multi-Site-Pilotprogramms sind nicht berechtigt, mehrere Sites mit Tableau Cloud Manager zu verwalten. Weitere Informationen über die Verfügbarkeit von Funktionen erhalten Sie von Ihrem Tableau-Kundenbetreuer.

Die Seite Sites enthält Daten zu jeder Site in Ihrem Mandanten (einschließlich Site-Speicherort, Benutzeranzahl und Speichernutzung). Mithilfe von TCM können Sie Sites und Benutzer verwalten, die Steuerung von Inhalten und Site-Einstellungen ist jedoch nicht möglich. Diese Funktionen sind Benutzern mit der Rolle „Site-Administrator“ vorbehalten, die über die erforderlichen Zugriffsrechte und Berechtigungen auf der Site-Ebene verfügen.

Dieses Thema führt Sie durch die Schritte zum Hinzufügen neuer Sites und Ändern vorhandener Sites in TCM.

## Hinzufügen von Sites

Als Cloud-Administrator können Sie die Funktionen Ihres Unternehmens innerhalb von Tableau Cloud erweitern, indem Sie neue Sites hinzufügen. Tableau empfiehlt die Erstellung von Sites, wenn Sie einen ganz spezifischen Satz von Benutzern und deren Inhalten getrennt von anderen verwalten müssen. Erwägen Sie die Erstellung einer Site für die folgenden Szenarien:

- **Umgebungstrennung:** Um zwischen Entwicklungs-, Test- und Produktionsumgebungen unterscheiden zu können.
- **Projektisolierung:** Für Projekte, die Vertraulichkeit erfordern oder die von bereits bestehenden Projekten unabhängig sind.
- **Regionale Anforderungen:** Wenn Ihr Unternehmen in neue Regionen expandieren möchte oder bestimmte Gesetze zur Datenaufbewahrung und zum Datenschutz einhalten muss.

Um eine Site hinzuzufügen, gehen Sie wie folgt vor:

1. Melden Sie sich in TCM als Cloud-Administrator an.
2. Klicken Sie auf der Seite Sites auf Neue Site.
3. Füllen Sie die Felder im Dialogfeld „Neue Site“ wie folgt aus:
    
    ![](/tableau/current/de-de/online/de-de/Img/tcm_sites_new.png)
    
    1. **Site-Name:** Ein Name für die Tableau Cloud-Site. Der Site-Name kann der Name Ihres Unternehmens oder eines bestimmten Teams sein (z. B. „Vertrieb“ oder „Marketing“). Geben Sie einen aussagekräftigen Namen an, dann können Benutzer den beabsichtigten Zweck der Site schnell verstehen.
        
        - Dieser muss innerhalb von Tableau Cloud Manager (TCM) und dem Tableau Cloud-Pod, der den Mandanten hostet, eindeutig sein.
        - Er darf nur Unicode-Buchstaben, -Zahlen und die Zeichen `!@$%*.?-_,'()&/:#` enthalten.
        - Er darf nicht länger als 80 Zeichen sein.
    2. **Site-URI:** Der einheitliche Ressourcenbezeichner (Uniform Resource Identifier, URI), den Benutzer eingeben, um sich bei der Site anzumelden.
        
        - Er muss über alle Tableau Cloud-Pods hinweg eindeutig sein.
        - Er darf nur Buchstaben (`A-Z`, `a-z`), Zahlen (`0-9`), Bindestriche (`-`) oder Unterstriche (`_`) enthalten.
        - Er muss mit einem Buchstaben oder einer Zahl beginnen und enden.
    3. **Site-Speicherort:** Die Region oder der Pod, in der/dem die Tableau Cloud-Site gehostet wird. Wir empfehlen, die Stelle auszuwählen, die Ihrer Benutzerbasis am nächsten liegt.
    4. **Ursprünglicher Site-Administrator:** Die E-Mail-Adresse des ursprünglichen Site-Administrators. Damit Sie auf Analysen und Einstellungen für die Site zugreifen können, fügen Sie sich selbst als ursprünglichen Site-Administrator hinzu. Weitere Site-Administratoren können später hinzugefügt werden.
4. Überprüfen Sie die Werte und klicken Sie auf Erstellen.

Der ursprüngliche Site-Administrator erhält eine E-Mail, in der die Vorgehensweise zum Anmelden bei der Site angegeben ist. Weitere Informationen finden Sie unter [Anmelden bei Tableau Cloud](https://help.tableau.com/current/online/de-de/to_signin.htm).

### Ändern der Site-Authentifizierung

Site-Authentifizierung kann nur von Site-Administratoren konfiguriert werden, direkt auf der Site-Ebene. Wenn Sie Cloud-Administrator sind, müssen Sie auch über Site-Administratorrechte verfügen, um Authentifizierungseinstellungen ändern zu können. Weitere Informationen finden Sie unter [Konfigurieren von Authentifizierung für Tableau Cloud-Sites](https://help.tableau.com/current/online/de-de/cloud_manager_auth.htm#configure-site-auth).

### Neue Site kann nicht hinzugefügt werden

Beim Hinzufügen einer Site zu Ihrem Mandanten wird der folgende Fehler angezeigt:

_„Site konnte nicht erstellt werden, da keine Kapazität vorhanden ist. Bearbeiten Sie die standardmäßigen Site-Limits oder passen Sie die Cloud-Limits an, und versuchen Sie es erneut.“_

Dieses Problem kann auftreten, wenn nicht genügend Mindestkapazität zum Erstellen der neuen Site verfügbar ist. Jede Site im Mandaten benötigt eine Mindestzuweisung an Kapazität, um zu funktionieren. Um dieses Problem zu beheben, überprüfen Sie die Tabelle mit den (von Tableau definierten) Mindestkapazitätslimits, und stellen Sie der neuen Site mehr Kapazität zur Verfügung.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Kapazitätstyp</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Mindestkapazitäts-Limit</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gleichzeitige Extrakte</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extrakt-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gleichzeitige Abonnements</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Veröffentlichungs-API&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gleichzeitige Schemas</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL-Datendienst-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisierungen (bei Lizenzierung mit kapazitätsbasiertem Modell)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse-Zusammenfassungen (bei Lizenzierung mit kapazitätsbasiertem Modell)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Um mehr Kapazität verfügbar zu machen, können Sie Kapazität von anderen Sites umverteilen und so die nicht zugewiesene Kapazität erhöhen.

1. Melden Sie sich in [Tableau Cloud Manager](https://cloudmanager.tableau.com/) (TCM) als Cloud-Administrator an.
2. Wechseln Sie im linken Navigationsbereich zu der Seite Kapazitäten.
3. Klicken Sie auf der Seite Kapazitäten auf die Schaltfläche Site-Limits anpassen.
4. Identifizieren Sie die Site und die Kapazitätstypen, die über Kapazitäten verfügen und die Sie zur Verfügung stellen können.
5. Geben Sie einen Wert ein, oder wählen Sie die Schaltfläche mit dem Abwärtspfeil neben dem Kapazitätstyp aus, um das Kapazitätslimit zu reduzieren.
6. Wenn Sie fertig sind, klicken Sie auf Speichern.

Nachdem Sie durch Anpassung der Kapazitätslimits Kapazität freigegeben haben, fügen Sie die neue Site erneut hinzu. Weitere Informationen zum Hinzufügen von Sites finden Sie unter [Hinzufügen, Umbenennen, Löschen und Aktivieren von Sites](#).

## Umbennen von Sites

Sie können Sites umbenennen, um organisatorische Änderungen widerzuspiegeln. Beim Umbenennen einer Site wird der einheitliche Ressourcenbezeichner (Uniform Resource Identifier, URI) der Site aktualisiert, wodurch vorhandene Site-Verweise ungültig werden.

**Wichtig:** Das Ändern eines Site-Namens ist ein störender Vorgang, der den Zugriff auf alle Site-Inhalte beeinträchtigt. Weisen Sie Site-Administratoren und Benutzer nach der Änderung an, ihre Lesezeichen, eingebetteten Ansichten und externen Apps mit der neuen Site-URI zu aktualisieren.

Benennen Sie zuerst eine Test-Site um, um die Auswirkungen zu verstehen. Beim Testen wird überprüft, ob Ihre Links und Apps funktionieren, und Sie haben dann genug Zeit, die Benutzer auf die Umbenennung von Produktions-Sites vorzubereiten.

Um eine Site umzubenennen, gehen Sie wie folgt vor:

1. Melden Sie sich in TCM als Cloud-Administrator an.
2. Wählen Sie auf die Seite Sites die Site aus, die Sie umbenennen möchten.
3. Klicken Sie auf das Menü Aktionen oder auf das Symbol mit den drei Punkten (**...**), und wählen Sie Umbenennen aus.
4. Füllen Sie die Felder im Dialogfeld „Site umbenennen“ wie folgt aus:
    
    1. **Neuer Site-Name:** Der neue Name für die Tableau Cloud-Site.
        
        - Dieser muss innerhalb von Tableau Cloud Manager (TCM) und dem Tableau Cloud-Pod, der den Mandanten hostet, eindeutig sein.
        - Er darf nur Unicode-Buchstaben, -Zahlen und die Zeichen `!@$%*.?-_,'()&/:#` enthalten.
        - Er darf nicht länger als 80 Zeichen sein.
    2. **Neue Site-URI:** Der neue einheitliche Ressourcenbezeichner (Uniform Resource Identifier, URI), den Benutzer eingeben, um sich bei der Site anzumelden. Diese URI wird automatisch aktualisiert, um mit dem neuen Site-Namen übereinzustimmen, aber Sie können einen benutzerdefinierten Wert eingeben.
        
        - Er muss über alle Tableau Cloud-Pods hinweg eindeutig sein.
        - Er darf nur Buchstaben (`A-Z`, `a-z`), Zahlen (`0-9`), Bindestriche (`-`) oder Unterstriche (`_`) enthalten.
        - Er muss mit einem Buchstaben oder einer Zahl beginnen und enden.
5. Überprüfen Sie die Werte, und klicken Sie auf Umbenenne.

## Löschen von Sites

Durch das Löschen einer Site wird diese sofort deaktiviert und so eingeplant, dass sie nach 30 Tagen gelöscht wird. Während dieser Zeit ist die Site für Benutzer nicht zugänglich – Sie können sie jedoch innerhalb des 30-tägigen Zeitraums jederzeit wieder aktivieren. Stellen Sie vor dem Löschen sicher, dass Site-Administratoren die Inhaltseigentümer benachrichtigt haben, alle erforderlichen Arbeitsmappen und Datenquellen zu sichern. Nach Ablauf der 30-tägigen Frist kann die Löschung der Site nicht mehr rückgängig gemacht werden und sämtliche veröffentlichten Inhalte werden dauerhaft entfernt.

**Hinweis:** Falls Sie eine Site versehentlich löschen, warten Sie bis zu 24 Stunden, bis der Vorgang abgeschlossen ist, bevor Sie versuchen, die Site erneut zu aktivieren.

Um eine Site zu löschen, gehen Sie wie folgt vor:

1. Melden Sie sich in TCM als Cloud-Administrator an.
2. Navigieren Sie auf die Seite Sites und aktivieren Sie das Kontrollkästchen neben der Site, die Sie löschen möchten.
3. Klicken Sie auf das Menü Aktionen oder auf das Symbol mit den drei Punkten (**...**), und wählen Sie Löschen aus.
4. Klicken Sie in dem Bestätigungsdialogfeld auf Löschen. Es wird eine Benachrichtigung angezeigt, die darauf hinweist, dass die Site zur Löschung eingeplant ist.

Nachdem eine Site zur Löschung eingeplant wurde, hat sie den Status „Löschen ausstehend“ und wird beim Löschen aus der Seite „Sites“ in Cloud Manager entfernt. Wenn Sie anzeigen möchten, wie viele Tage noch bis zum Löschen verbleiben, zeigen Sie mit dem Mauszeiger auf das Informationssymbol in der Spalte Status.

![](/tableau/current/de-de/online/de-de/Img/tcm_sites_delete_info.png)

## Aktivieren von Sites

Cloud-Administratoren können eine zur Löschung eingeplante Site innerhalb der 30-tägigen Frist aktivieren, um zu verhindern, dass sie dauerhaft gelöscht wird, und wieder verfügbar wird.

Um eine Site zu aktivieren, gehen Sie wie folgt vor:

1. Melden Sie sich in TCM als Cloud-Administrator an.
2. Navigieren Sie auf die Seite Sites und aktivieren Sie das Kontrollkästchen neben der Site, die Sie aktivieren möchten.
3. Klicken Sie auf das Menü Aktionen oder auf das Symbol mit den drei Punkten (**...**), und wählen Sie Aktivieren aus.
4. Klicken Sie in dem Bestätigungsdialogfeld auf Aktivieren.

Nachdem eine Site aktiviert wurde, hat sie den Status „Aktiv“ und ist wieder für Benutzer zugänglich. Durch Aktivieren der Site bleiben alle vorhandenen Arbeitsmappen und Datenquellen ohne Änderungen erhalten.

### Benutzeraktivierung und Site-Rollen

Beim Aktivieren einer Site werden Benutzer wieder auf die Rollen zurückgesetzt, die sie vor der geplanten Löschung der Site innehatten. Wenn nicht genügend Lizenzen verfügbar sind (z. B. wenn andere Sites Lizenzen belegt haben, während die Site ausgesetzt war), werden Benutzer hinzugefügt, bis die Anzahl der verfügbaren Lizenzen erschöpft ist. Alle übrigen Benutzer sind für die Site unlizenziert.

Um die betroffenen Benutzer zu lizenzieren, passen Sie die Site-Rollenlimits Site-übergreifend an. Weitere Informationen dazu finden Sie unter [Verwalten von Site-Rollenlimits](https://help.tableau.com/current/online/de-de/cloud_manager_site_role_limit.htm).