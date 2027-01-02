---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2beca6de93878188a545295f3ab4e7ffabcb1bad7969335514a104e735bb917b
title: Anpassen Ihres Servers
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/customize.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d1af565338f240abafe92c9a68b85b59bf675e7b95a581a3002fd64cc051ab5
description: Customize Tableau Server web pages with your company name, logos, language, and locale.
---
[Zum Hauptinhalt springen](#main-content)

# Anpassen Ihres Servers

Sie können das Aussehen der Webseiten in Tableau Server anpassen, um sie für Ihr Unternehmen oder Ihre Gruppe zu personalisieren. Sie können diese Anpassungen vornehmen:

- Ändern Sie den auf der Browserregisterkarte, in QuickInfos und Meldungen angezeigten Servernamen.
- Ändern Sie die in der Webumgebung angezeigten Logos.
    
    Weitere Informationen finden Sie unter [tsm customize](https://help.tableau.com/current/server-linux/de-de/cli_customize.htm).
- Legen Sie die für die Webumgebung verwendete Sprache und das für Ansichten verwendete Gebietsschema fest. Siehe [Sprache und Gebietsschema für Tableau Server](https://help.tableau.com/current/server-linux/de-de/lang_intro.htm).
- Installieren Sie benutzerdefinierte Schriftarten in Tableau Server und auf Client-Computern, die mit Tableau Server verbunden sind. Siehe [Verwenden benutzerdefinierter Schriftarten in Tableau Server](https://help.tableau.com/current/server-linux/de-de/customize_fonts.htm).
- Fügen Sie der Anmeldeseite für den Server einen benutzerdefinierten Hinweis hinzu. Mit der Einstellung Anmelden können Sie Text hinzufügen. Sie können optional den Text mit einer URL zu einem Link zu machen. Dieser Hinweis wird auch angezeigt, wenn ein Benutzer einen Anmeldefehler erhält.
    
    Benutzerdefinierte Hinweise werden in Tableau Mobile nicht angezeigt. Wenn Tableau Server mit [Identitätspools](https://help.tableau.com/current/server-linux/de-de/identity_pools.htm) konfiguriert ist, wird der Hinweis bezüglich der Anpassung der Anmeldung sowohl auf der Zielseite von Tableau Server unter allen Anmeldeoptionen als auch auf der Seite angezeigt, auf der die Benutzer Ihres (von TSM-konfigurierten) Ausgangspools ihren Benutzernamen und ihr Kennwort eingeben.
    
    Um einen benutzerdefinierten Hinweis festzulegen, melden Sie sich bei einer Website auf Tableau Server an. Wählen Sie im linken Navigationsbereich in der Dropdown-Liste Alle Sites verwalten aus. Wählen Sie Einstellungen und fügen Sie zu Anpassung der Anmeldung eine Nachricht hinzu.
    
    Weitere Informationen finden Sie unter [Servereinstellungen (Allgemein und Anpassung)](https://help.tableau.com/current/server-linux/de-de/maintenance_set.htm#SignInCustom).
- Fügen Sie dem Begrüßungsbanner auf der Startseite eine benutzerdefinierte Nachricht hinzu, die alle Server-Benutzer sehen können. Die benutzerdefinierte Nachricht kann bis zu 240 Zeichen Text und Hyperlinks sowie einen Absatzumbruch enthalten. Administratoren können auch das standardmäßige Tableau-Begrüßungsbanner für den Server deaktivieren.
    
    Um ein benutzerdefiniertes Begrüßungsbanner festzulegen, melden Sie sich über Tableau Server bei einer Site an. Wählen Sie im linken Navigationsbereich Alle Sites verwalten aus der Dropdown-Liste für Sites aus. Wählen Sie die Option Einstellungen aus und navigieren Sie dann zur Seite Anpassung.

Administratoren und Projektleiter können der Miniaturbildansicht auch Projektbilder hinzufügen. Weitere Informationen finden Sie unter [Hinzufügen eines Projektbilds](https://help.tableau.com/current/server-linux/de-de/custom_projectimage.htm).

## Andere Artikel in diesem Abschnitt