---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6541864eab0d26415cb277744801843fc607fc652caaea3d6a9f9ad75985051
title: Verwalten der Benutzersichtbarkeit
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/user_visibility.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/user_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2b7cc14c4a4fac9aa4bc63e97242c074ef0b5b5a056eb48f054e70487358a59
description: Hide user and group names for users with Viewer and Explorer site roles on Tableau Cloud and Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten der Site-Benutzersichtbarkeit

Standardmäßig können alle Site-Benutzer Aliase, Projektbesitz und Kommentare anderer Benutzer anzeigen, wenn ihre Berechtigungen dies zulassen. Mit der Einstellung "Benutzersichtbarkeit" können Administratoren verwalten, ob Benutzer mit Betrachter- und Explorer-Websiterollen andere Benutzer und Gruppen auf der Website sehen können, was für Websites wichtig sein kann, die von mehreren Clients verwendet werden. Weitere Informationen zu Site-spezifischen Rollen finden Sie unter [Festlegen der Site-spezifischen Rollen von Benutzern](https://help.tableau.com/current/server-linux/de-de/users_site_roles.htm).

## Einschränken der Benutzersichtbarkeit

Das Festlegen der Benutzertransparenz auf **Eingeschränkt** wirkt sich auf bestimmte Tools für die Zusammenarbeit aus und blendet Benutzerinformationen in Tableau Cloud und Tableau Server aus. Die eingeschränkte Benutzersichtbarkeit deaktiviert entweder die Funktion für Viewer und Explorer (mit Ausnahme von Site-Administrator-Explorern) oder entfernt Benutzerdaten aus anderen Bereichen. Beachten Sie, dass Ersteller und Administratoren weiterhin Benutzerdaten einsehen können, wenn die Benutzersichtbarkeit auf "Eingeschränkt" festgelegt ist.

So schränken Sie die Benutzersichtbarkeit für Explorer und Betrachter (mit Ausnahme von Site-Administrator-Explorern) ein:

- Navigieren zur Seite Einstellungen der Site
- Wählen Sie die Option Eingeschränkt in der Einstellung Benutzersichtbarkeit aus.

Im Folgenden finden Sie eine Liste der Websitebereiche, die betroffen sind, wenn die Benutzersichtbarkeit auf Eingeschränkt gesetzt ist. Sofern nicht angegeben, dass die Funktion für alle Benutzer deaktiviert ist, sind nur Explorer oder Betrachter ohne Administratorberechtigung betroffen.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Bereich</td><td style="font-weight: bold;">Auswirkung</td></tr><tr><td>Suche</td><td>Benutzerdaten werden nicht angezeigt</td></tr><tr><td>Inhaltsbesitzer</td><td>Benutzerdaten werden nicht angezeigt (Explorer und Betrachter können sich selbst nicht sehen, aber ihre Inhalte in "Eigene Inhalte" anzeigen)</td></tr><tr><td>Profilbilder</td><td>Benutzerdaten werden nicht angezeigt</td></tr><tr><td>Abonnements</td><td><p>Benutzerdaten werden nicht angezeigt</p><p>&nbsp;</p></td></tr><tr><td>Empfehlungen</td><td>Ähnliche Benutzer nicht angezeigt (alle Benutzer)</td></tr><tr><td>Hinzufügen/Bearbeiten von Tags</td><td>Explorer und Betrachter können Tags sehen, diese aber nicht löschen oder bearbeiten.</td></tr><tr><td>"Wer hat diese Ansicht gesehen?"</td><td>Deaktiviert</td></tr><tr><td>"Frag die Daten"-Nutzungsanalysen</td><td>Deaktiviert</td></tr><tr><td>Berechtigungsdialoge</td><td>Deaktiviert</td></tr><tr><td>Namensfreigabe</td><td>Deaktiviert (alle Benutzer)</td></tr><tr><td>Warnungen</td><td><p>Deaktiviert (alle Benutzer)</p><p>Vorhandene Warnungen werden angehalten</p></td></tr><tr><td>Kommentare</td><td>Deaktiviert (alle Benutzer)</td></tr><tr><td>Öffentliche benutzerdefinierte Ansichten</td><td><p>Deaktiviert (alle Benutzer)</p><p>Vorhandene öffentliche benutzerdefinierte Ansichten werden als privat angezeigt</p></td></tr><tr><td>Zugang anfordern</td><td>Deaktiviert (alle Benutzer)</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td><p>Veröffentlichen von Arbeitsmappen, die in Desktop deaktiviert sind</p><p>Benutzerdaten in Benutzerfiltern nicht angezeigt</p></td></tr><tr><td>Tableau Pulse</td><td>Die Schaltfläche zum Anzeigen und Verwalten von Followern wird in den Metriken nicht angezeigt.</td></tr><tr><td>Tableau Catalog (mit <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span>)</td><td><p>Benutzerdaten werden nicht angezeigt</p></td></tr></tbody></table>

Wenn „Benutzersichtbarkeit“ auf „Eingeschränkt“ festgelegt ist, verhalten sich Tableau Server-REST API- und Metadaten-API-Aufrufe wie in der Tabelle oben beschrieben. Es ist weiterhin möglich, API-Aufrufe zu tätigen, die auf eine bekannte Benutzer-ID verweisen.

Benutzer einer Site können mit Ansichten interagieren und sie ändern, z. B. für die Anwendung von Filtern. Wenn dieser Benutzer seine geänderte Ansicht mit anderen teilt oder wenn der Benutzer etwas aus dieser geänderten Ansicht erstellt (z. B. eine metrische oder eine private benutzerdefinierte Ansicht), dann erscheint der Name dieses Benutzers in der URL. Stellen Sie sicher, dass die URL für diese geänderte Ansicht nur an Benutzer verteilt wird, die den Namen dieser Person sehen dürfen.

**Hinweis:** Wenn ein Benutzer Mitglied mehrerer Sites ist, werden beim Eingeben einer E-Mail-Adresse auf der Anmeldeseite für Tableau Cloud die Namen aller Sites zurückgegeben, denen der Benutzer angehört.

### Bewährte Praktiken zur Einschränkung der Benutzersichtbarkeit

Administratoren können auch überprüfen, dass Benutzer- und Gruppendaten auf folgende Weise nicht sichtbar sind:

- Berechtigungen konfigurieren, um Inhalte nur für die entsprechenden Parteien bereitzustellen. Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/server-linux/de-de/permissions.htm).
    - Eingeschränkte Benutzersichtbarkeit blendet identifizierende Benutzerdaten vor der Suche aus, gibt jedoch möglicherweise Inhalte zurück, die der Benutzer veröffentlicht hat, auch bei der Suche nach dem Eigentümernamen, wenn die suchende Person über die entsprechende Anzeigeberechtigung verfügt.
    - Einem Benutzer, der eine Arbeitsmappe mit einem doppelten Titel im gleichen Projekt veröffentlicht, wird unter Umständen eine Warnung angezeigt, dass eine Arbeitsmappe mit diesem Titel bereits vorhanden ist.
- Bei Bedarf Sicherheit auf Zeilenebene anwenden.
- Überprüfen Sie, dass Metadaten in Dashboards keine Benutzerdaten enthalten.
- Überprüfen Sie, dass Berechnungen, auf die Benutzer zugreifen, keine Benutzermetadaten enthalten (z. B. Benutzerfilter).

## Wiederherstellen der vollständigen Benutzersichtbarkeit

Wenn Administratoren die Benutzersichtbarkeit wieder auf "Vollständig" festlegen, bleiben Funktionen, die für alle Benutzer durch eingeschränkte Benutzersichtbarkeit deaktiviert sind (z. B. Kommentare und Warnungen), deaktiviert. Administratoren können diese Funktionen über die Seite "Einstellungen" der Website reaktivieren.

Alle vorherigen Feature-Einstellungen werden nicht beibehalten, wenn die Benutzersichtbarkeit auf "Vollständig" festgelegt ist, und die betroffenen Features werden nicht automatisch aktiviert.