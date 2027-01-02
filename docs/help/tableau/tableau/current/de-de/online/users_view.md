---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1300bc6d9496749990720aa6cb11d5d25a2a968a52e40fd73d413038e87070ca
title: Anzeigen, Verwalten oder Entfernen von Benutzern
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/users_view.md
canonical_url: https://help.tableau.com/current/online/de-de/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02f7489aa64230b2de38ae03e1cded336cce3da91545a62a6fdce1c36ff4e9c8
description: View, manage, or remove users on a Tableau Cloud site.
---
[Zum Hauptinhalt springen](#main-content)

# Anzeigen, Verwalten oder Entfernen von Benutzern

Site-Administratoren können die Benutzer einer Site verwalten. So können sie zum Beispiel Benutzer hinzufügen und entfernen, Gruppen einrichten, in denen diese Benutzer Mitglieder sind, deren Site-Rollen festlegen usw.

Anzeigen und Verwalten von Benutzern auf einer Site

Melden Sie sich bei einer Site als Site-Administrator an und wählen Sie dann Benutzer aus. Auf dieser Seite können Sie Benutzer folgendermaßen verwalten:

- Einstellen der Gruppenmitgliedschaft, Festlegen einer site-spezifischen Rolle oder Entfernen von Benutzern von der Site. Wenn Sie die Site für Single Sign-On (SSO) konfiguriert haben, können Sie die Authentifizierungsmethode der ausgewählten Benutzer festlegen.
    
    ![Die Liste der Site-Benutzer mit hervorgehobener Site-Rolle im Aktionsmenü.](/tableau/current/de-de/online/de-de/Img/user_site_view_settings_cloud.png)
- Wählen Sie den Namen des Benutzers aus, um Details dazu anzuzeigen, wie z. B. die Inhalte, deren Inhaber diese Person ist, abonnierte Ansichten und ihre Kontoeinstellungen.
    
    Die Seite Einstellungen des Benutzers steht Ihnen nur zur Verfügung, wenn ein Benutzer Mitglied ausschließlich der Sites ist, deren Site-Administrator Sie sind. Sie können unter Konto die E-Mail-Adresse aktualisieren, an die der Benutzer Benachrichtigungen erhält. Die E-Mail-Adresse wird nur für Benachrichtigungszwecke und nicht für die Anmeldung verwendet. Aus Sicherheitsgründen können Sie nur die E-Mail-Adresse eines Benutzers aktualisieren, der Mitglied nur einer Site ist.

Suchen nach Benutzern (oder Gruppen)

Um nach einem bestimmten Benutzer (oder eine Gruppe) zu suchen, verwenden Sie den Filterumschalter rechts oben, um das Suchfeld und den Filter für Site-spezifische Rollen anzuzeigen. Verwenden Sie dann das Suchfeld oder die Filter, um den gewünschten Benutzer (oder die Gruppe) zu finden. Beim Suchvorgang werden die Attribute "Anzeigename" und "Benutzername" überprüft.

Im Suchfeld wird das Platzhalterzeichen (\*) unterstützt. Wenn Sie beispielsweise nach `John*` suchen, werden alle Benutzernamen zurückgegeben, die mit _John_ beginnen.

Außerdem haben Sie die folgenden Möglichkeiten:

- Verwenden Sie das Platzhalterzeichen (\*) mit einem Sonderzeichen, um nach Namen zu suchen, die Sonderzeichen enthalten. Beispiel: `sync-*` oder `*sync-*`.
- Verwenden Sie beim Filtern von Benutzernamen das Platzhalterzeichen (\*) mit AND- oder OR-Bedingungen. Beispiel: Eine Suche nach `*aw* AND John*` gibt alle Benutzer zurück, deren Namen die Zeichenfolge _aw_ enthalten und deren Namen mit _John_ beginnen.
    - Beachten Sie, dass der Platzhalter mit AND oder OR nur beim Filtern von Benutzernamen verfügbar ist, nicht bei Anzeigenamen.
- Beim Suchen nach Namen, die Umlaute enthalten, müssen Namen mit genau den Umlauten eingegeben werden, damit relevante Ergebnisse zurückgegeben werden. Beispiel: Wenn Sie nach einem _José_ suchen, müssen Sie auch exakt `José` eingeben. Eine Suche nur nach `Jose` würde keine Ergebnisse zurückgeben.

![Eine Suchleiste und Dropdown-Menüs zum Filtern nach Site-Rolle.](/tableau/current/de-de/online/de-de/Img/user_view_search.png)

Entfernen eines Benutzers von einer Site

Sie können einen Benutzer nur dann entfernen, wenn der Benutzer kein Eigentümer von Inhalten (z. B. Projekte, Arbeitsmappen, Ansichten, Datenquellen, Sammlungen oder Benachrichtigungen) ist. Wenn Sie versuchen, einen Benutzer zu entfernen, der Eigentümer von Inhalten ist, wird die Site-spezifische Rolle des Benutzers auf **Nicht lizenziert** gesetzt, der Benutzer jedoch wird nicht entfernt.

Wenn in der Standardgruppe Alle Benutzer Site-Rolle bei Anmeldung gewähren aktiviert wurde, muss der Inhalt dieses Benutzers einem anderen Benutzer neu zugewiesen oder entfernt werden, bevor er unlizenziert oder entfernt werden kann. Weitere Informationen zum Gewähren von Rollen bei der Anmeldung finden Sie unter [Entfernen von Benutzern, die bei der Funktion "Rolle beim Anmelden gewähren" betroffen sind](https://help.tableau.com/current/online/de-de/grant_role.htm#remove). Weitere Informationen zum Ändern des Inhaltsbesitzes finden Sie unter [Verwalten des Inhaltsbesitzrechts](https://help.tableau.com/current/online/de-de/owner.htm).[Verwalten des Inhaltsbesitzrechts](https://help.tableau.com/current/online/de-de/owner.htm)

**Hinweis**: Wenn ein Administrator bei Tableau Server einen Benutzer von einer Site entfernt (und der Benutzer nur zu dieser einen Site gehört), wird der Benutzer auch vom Server gelöscht.

1. Melden Sie sich bei einer Site als Administrator und rufen Sie die Seite Benutzer auf. Markieren Sie mindestens einen Benutzer, der entfernt werden soll, und wählen Sie dann Aktionen > Von Site entfernen aus.
    
    ![Die Site-Benutzerliste mit dem Aktionsmenü.](/tableau/current/de-de/online/de-de/Img/user_site_remove_server.png)
2. Klicken Sie im Bestätigungsdialog auf **Benutzer entfernen**.