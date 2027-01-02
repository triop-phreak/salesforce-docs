---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 79a1ac3ba85896c2589fe349ff6e6dda470496478528b4f1959c6e6b595f6050
title: Aktivieren des Kontos "Als Dienst ausführen" als Betriebssystem
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/runas_os.md
canonical_url: https://help.tableau.com/current/server/de-de/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ded68b2bba569b387d70892663508c9702ce9a15b2430dd93531c9ee7d6687d4
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[Zum Hauptinhalt springen](#main-content)

# Aktivieren des Kontos "Als Dienst ausführen" als Betriebssystem

Für die Verwendung der Kerberos-Delegierung mit Tableau Server muss das Konto "Als Dienst ausführen" so konfiguriert sein, dass es auf jedem Tableau Server-Knoten als Betriebssystem agiert.

1. Wählen Sie auf dem Computer, auf dem Tableau Server ausgeführt wird, die Option Start > Systemsteuerung > Verwaltung > Lokale Sicherheitsrichtlinie aus.
2. Erweitern Sie im Fenster Lokale Sicherheitseinstellungen die Option Lokale Richtlinien, klicken Sie auf Zuweisen von Benutzerrechten, klicken Sie dann mit der rechten Maustaste auf Einsetzen als Teil des Betriebssystems, und wählen Sie Eigenschaften aus.
    
    ![Im Fenster „Lokale Sicherheitsrichtlinie“ werden die Einstellungen für die Zuweisung von Benutzerrechten angezeigt, wobei die Einstellung „Als Teil des Betriebssystems agieren“ hervorgehoben ist.](/tableau/current/de-de/server/de-de/Img/runas_os.png)
3. Im Fenster "Eigenschaften von Als Teil des Betriebssystems agieren" klicken Sie auf Benutzer oder Gruppe hinzufügen.
4. Geben Sie den `<domain>\<username>` für das Tableau Server-Konto "Als Dienst ausführen" ein (z. B.: `MYCOMPANY\tableau_server`) und klicken Sie anschließend auf Namen überprüfen.
5. Wenn das Konto richtig zugeordnet werden kann, wird es unterstrichen. Klicken Sie auf OK.
6. Klicken Sie auf OK, um die Fenster für lokale Sicherheitsrichtlinien zu schließen.