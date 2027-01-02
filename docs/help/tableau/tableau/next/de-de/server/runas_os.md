---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b4081ac1e696b26de394adf57554b8e6136fc925eb8da1199f788d1934fa551
title: Aktivieren des Kontos "Als Dienst ausführen" als Betriebssystem
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/runas_os.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d67fd65b69899341436e0508a2e2372eb442222de45caef55697f4397677096
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[Zum Hauptinhalt springen](#main-content)

# Aktivieren des Kontos "Als Dienst ausführen" als Betriebssystem

Für die Verwendung der Kerberos-Delegierung mit Tableau Server muss das Konto "Als Dienst ausführen" so konfiguriert sein, dass es auf jedem Tableau Server-Knoten als Betriebssystem agiert.

1. Wählen Sie auf dem Computer, auf dem Tableau Server ausgeführt wird, die Option Start > Systemsteuerung > Verwaltung > Lokale Sicherheitsrichtlinie aus.
2. Erweitern Sie im Fenster Lokale Sicherheitseinstellungen die Option Lokale Richtlinien, klicken Sie auf Zuweisen von Benutzerrechten, klicken Sie dann mit der rechten Maustaste auf Einsetzen als Teil des Betriebssystems, und wählen Sie Eigenschaften aus.
    
    ![Im Fenster „Lokale Sicherheitsrichtlinie“ werden die Einstellungen für die Zuweisung von Benutzerrechten angezeigt, wobei die Einstellung „Als Teil des Betriebssystems agieren“ hervorgehoben ist.](/tableau/next/de-de/server/de-de/Img/runas_os.png)
3. Im Fenster "Eigenschaften von Als Teil des Betriebssystems agieren" klicken Sie auf Benutzer oder Gruppe hinzufügen.
4. Geben Sie den `<domain>\<username>` für das Tableau Server-Konto "Als Dienst ausführen" ein (z. B.: `MYCOMPANY\tableau_server`) und klicken Sie anschließend auf Namen überprüfen.
5. Wenn das Konto richtig zugeordnet werden kann, wird es unterstrichen. Klicken Sie auf OK.
6. Klicken Sie auf OK, um die Fenster für lokale Sicherheitsrichtlinien zu schließen.