---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ac56de3763e0e37e29b9688e675d7c799d43c4d77aec0f0880c0d45836c3e69
title: Festlegen der Sprache für Einladungs-E-Mails
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/email_language.md
canonical_url: https://help.tableau.com/current/online/de-de/email_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab66d35fb9b54d58320a738d000b5374a9739d7ed4cfde5d526105fc27c9bca1
description: Set the default language for invitation emails.
---
[Zum Hauptinhalt springen](#main-content)

# Festlegen der Sprache für Einladungs-E-Mails

Sie können die Standardsprache für Site-Einladungs-E-Mails (Begrüßungsbenachrichtigungen) festlegen, die an neue Benutzer gesendet werden, wenn Sie diese zu Ihrer Tableau Cloud-Site oder Ihrem TCM-Mandanten (Tableau Cloud Manager) hinzufügen.Legen Sie eine einzelne Sprache für Einladungs-E-Mail-Benachrichtigungen fest, oder legen Sie über die Tableau REST API oder die TCM-REST API eine Sprache pro Benutzer fest.

## Methode 1: Konfigurieren einer Standardsprache auf der Site-Ebene (nur Tableau Cloud)

Die Einstellung E-Mail-Sprache auf Site-Ebene weist jeder Einladung-E-Mail zu einer Site eine vorhersehbare Sprache zu.Neue Einladungs-E-Mails verwenden die Standardsprache für alle Benutzer, für die keine individuelle Sprache konfiguriert ist (alle neuen Benutzer).Wenn keine Standardsprache festgelegt ist, wird die Einladungs-E-Mail des Benutzers in Englisch (US) gesendet.

1. Melden Sie sich als Site-Administrator bei [Tableau Cloud](https://online.tableau.com/) an.
2. Wechseln Sie im linken Navigationsbereich zu Einstellungen, und scrollen Sie zu E-Mail-Sprache.
3. Wählen Sie im Dropdown-Menü Sprache die Sprache aus, in der für E-Mail-Einladungen für Sites gesendet werden sollen.
4. Klicken Sie auf Speichern.

## Methode 2: Konfigurieren einer Sprache für Benutzer

Mit dieser benutzerspezifischen Methode können Sie die Sprache für einzelne Benutzer konfigurieren (z. B. für Mitglieder eines regionalen Teams).Wenn für den Benutzer keine Sprache festgelegt ist, wird die E-Mail-Einladung des Benutzers auf Englisch (US) gesendet.

### Tableau Cloud

Als Site-Administrator können Sie die Tableau-REST API verwenden, um die Sprache für einen bestimmten Benutzer festzulegen.Eine auf diese Weise konfigurierte Sprache überschreibt die auf der Site-Ebene festgelegte Einstellung E-Mail-Sprache für E-Mail-Einladungen an diesen Benutzer.

Weitere Informationen finden Sie unter den Methoden [Benutzer zur Site hinzufügen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) und [Benutzer aktualisieren](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_users_and_groups.htm#update_user).

### Tableau Cloud Manager (TCM)

Als Cloud-Administrator können Sie die TCM-REST API verwenden, um die Sprache für einen bestimmten Benutzer auf dem Mandanten und der Site festzulegen.Durch Festlegen der Sprache für den TCM-Benutzer (Cloud-Administrator) wird die Sprache für die E-Mail-Einladungen auf der Mandantenebene festgelegt.Durch Festlegen der Sprache für einen Site-Benutzer wird auch die Sprache für die E-Mail-Einladungen auf der Site-Ebene festgelegt, und die eventuell auf der Site-Ebene festgelegte Standardeinstellung E-Mail-Sprache wird überschrieben.

Weitere Informationen finden Sie unter den Methoden [Mandantenbenutzer hinzufügen](https://help.tableau.com/current/api/cloud-manager/de-de/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole) und [Mandantenbenutzer aktualisieren](https://help.tableau.com/current/api/cloud-manager/de-de/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole).