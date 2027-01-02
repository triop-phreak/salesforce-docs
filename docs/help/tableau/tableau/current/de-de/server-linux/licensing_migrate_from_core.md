---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c7516eb34b0069dfc8ff973acdfb42fe96444986da0d26b061d9fdc5a4ba370
title: Migrieren von der kern- zur rollenbasierten Lizenzierung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/licensing_migrate_from_core.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/licensing_migrate_from_core.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d181b29b5adddbfd1dd333a0d557aca58c25d2b1c564a63271f0fc233f5ce0c
description: Migrate Tableau Server from core-based to role-based licensing.
---
[Zum Hauptinhalt springen](#main-content)

# Migrieren von der kern- zur rollenbasierten Lizenzierung

Sie können Tableau Server von einer kernbasierten Lizenzmetrik (zählt die Prozessorkerne, auf denen Tableau Server installiert ist) zu einer rollenbasierten Lizenzmetrik (zählt benannte Benutzer) migrieren. Weitere Informationen zu Lizenzierungskennzahlen finden Sie unter [Lizenzierung – Übersicht](https://help.tableau.com/current/server-linux/de-de/license_server_overview.htm#Licensing%20Overview).

## Vorbereiten auf die Migration zur rollenbasierten Lizenzierung

Bei der kernbasierten Lizenzierung ist eine unbegrenzte Anzahl von Benutzern zugelassen, einschließlich Gastkonten mit Leseberechtigung. Alle Benutzer erhalten beim Hinzufügen zu Tableau Server eine Site-spezifische Rolle. Diese Benutzer und Site-spezifischen Rollen bleiben bei einer Änderung der Lizenzierung erhalten. Da bei der rollenbasierten Lizenzierung die Anzahl der Benutzer begrenzt ist, sollten Sie sicherstellen, dass Ihre neuen rollenbasierten Lizenzen für die Anzahl der Benutzer ausreichen, die momentan mit Tableau Server verbunden sind, einschließlich der aktuell verwendeten Gastkonten.

> [!IMPORTANT]
> 
> **Wichtig:** Wenn Ihre neuen rollenbasierten Lizenzen nicht die volle Anzahl von Benutzern aufnehmen können, werden einige Benutzer in die Site-spezifische Rolle **Nicht lizenziert** wechseln, was sehr rechenintensiv sein kann. Bei einer großen Anzahl von Benutzern sind Ihre Anwendungsserverprozesse möglicherweise nicht verfügbar, bis alle Benutzer verarbeitet wurden. Dieser Vorgang kann Stunden dauern, planen Sie also entsprechend.

Stellen Sie vor der Migration sicher, dass Sie über Benutzerlizenzen und entsprechende Produktschlüssel verfügen, damit alle Benutzer nach Abschluss der Migration auf Tableau Server zugreifen können:

- Melden Sie sich beim [Tableau-Kundenportal](http://customer.tableausoftware.com/) an, um die Lizenzen zu überprüfen und die entsprechenden Produktschlüssel zu kopieren.
- Weitere Informationen zu Site-spezifischen Rollen finden Sie unter [Festlegen der Site-spezifischen Rollen von Benutzern](https://help.tableau.com/current/server-linux/de-de/users_site_roles.htm).
- Exportieren Sie zum Zählen der Benutzer in Ihrer Tableau Server-Installation eine Benutzerliste, und zählen Sie sie in einem Tool wie Microsoft Excel. Unter [Exportieren einer Benutzerliste](http://kb.tableau.com/articles/howto/exporting-user-list?lang=de-de) erfahren Sie, wie Sie eine Benutzerliste exportieren können.
- Um die CPU-Last zu reduzieren, entfernen Sie vor der Migration Benutzer, die nicht mehr vorhanden sind oder die keinen Zugriff mehr benötigen, aus Ihrer Umgebung.
- Wenn Sie Active Directory verwenden und nicht lizenzierte Benutzer auf dem Server verbleiben, kann das Deaktivieren von Synchronisierung für die Migration verhindern, dass synchronisierten Gruppen automatisch Lizenzen erteilt werden.

## Migrieren zur rollenbasierten Lizenzierung

Für die Migration zur rollenbasierten Lizenzierung müssen Sie Tableau Server anhalten, den kernbasierten Lizenzschlüssel deaktivieren, den bzw. die rollenbasierten Lizenzschlüssel aktivieren und dann Tableau Server starten. Dieser Vorgang führt zu einem Neustart von Tableau Server sowie einem Ausfall für Benutzer, daher sollten Sie die Migration der Lizenzierung zu einer Zeit mit geringer Nutzung durchführen.

1. Beenden Sie Tableau Server:
    
    Führen Sie den Befehl [`tsm stop`](https://help.tableau.com/current/server-linux/de-de/cli_stop_tsm.htm) aus.
2. Deaktivieren Sie den bzw. die kernbasierten Produktschlüssel:
    
    Führen Sie den Befehl [`tsm licenses deactivate`](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm#TSMDeactivate) mit dem bzw. den kernbasierten Produktschlüssel(n) aus.
3. Aktivieren Sie den bzw. die rollenbasierten Produktschlüssel:
    
    Führen Sie den Befehl [`tsm licenses activate`](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm#TSMActivate) mit dem bzw. den rollenbasierten Produktschlüssel(n) aus.
4. Starten Sie Tableau Server:
    
    Führen Sie den Befehl [`tsm start`](https://help.tableau.com/current/server-linux/de-de/cli_start_tsm.htm) aus.

## Verwenden rollenbasierter Lizenzen auf einem Server mit kernbasierter Lizenzierung

In der Version 2018.1 von Tableau Server können Sie Tableau Server-Installationen mit vorhandener kernbasierter Lizenzierung rollenbasierte Creator-Lizenzen hinzufügen.

**Hinweis:** Wenn Sie ein Upgrade einer Tableau Server-Installation auf Version 2018.1 durchführen, ohne rollenbasierte Lizenzen zu aktivieren, funktioniert Tableau Server wie zuvor. Mit Ausnahme der Umbenennung der vorherigen Site-Rolle **Betrachter** in **Schreibgeschützt** bleiben die Benutzeroberfläche und die Berechtigungen von Tableau Server dabei unverändert. In Version 2018.2 wurde die Site-Rolle **Nur lesen** eingestellt und wurde erneut zur Site-Rolle **Betrachter**.

Wenn **Creator**\-Lizenzen in Tableau Server eingeführt werden, müssen alle Serveradministratoren über **Creator**\-Lizenzrollen verfügen, wofür möglicherweise zusätzliche Lizenzen erforderlich sind. Administratoren können mit dem Befehl `tsm licenses activate` in Tableau Server zusätzliche **Creator**\-Lizenzen aktivieren, um die Kapazität lizenzierter Benutzer zu erhöhen. Durch die Aktivierung dieser rollenbasierten Lizenzen erhalten Sie eine Kombination aus den Funktionen, die durch die rollenbasierten Creator-Lizenzen gewährt werden, und den Funktionen, die Sie im Rahmen Ihrer kernbasierten Lizenz nutzen können. Weitere Informationen zu den verschiedenen Typen rollenbasierter Lizenzen finden Sie unter [Rollenbasierte Lizenzen](https://help.tableau.com/current/server-linux/de-de/license_server_overview.htm#user-based).

**Hinweis:** Die unbegrenzte Anzahl der Benutzer, die Zugriff auf Tableau Server unter der kernbasierten Lizenzierung haben, verfügt über dieselben Funktionen wie Benutzer mit einer **Explorer**\-Lizenz im Rahmen der rollenbasierten Lizenzierung. Die **Creator**\-Funktionalität ist auf die definierten Benutzerlizenzmodelle beschränkt.

Wenn beispielsweise eine Tableau Server-Installation über eine 16-Core-Lizenz mit Gastzugriff verfügt und Sie einen USL-Produktschlüssel (Updatable Subscription License) mit 10 Creator-Lizenzen hinzugefügt haben, würde dieser Server die folgenden Funktionen besitzen:

- Beschränkung auf 16 Prozessor-Cores für Hardware, unter der Tableau Server ausgeführt wird
- Gastzugriff
- Unbegrenzte Explorer-/Betrachter-Lizenzen (aus den unbegrenzten Benutzerlizenzen einer Kernlizenz)
- 10 Creator-Lizenzen

### Beispiel für eine Migration von einer Core-basierten Lizenzierung

Fortführung des oben genannten Beispiels: Wenn die Core-basierte Lizenz anschließend deaktiviert wird, stehen die folgenden Funktionen zur Verfügung:

- Keine Beschränkungen der Serverhardware
- Kein Gastzugriff
- 10 Creator-Lizenzen

Wenn Sie nach dem Deaktivieren Ihrer kernbasierten Lizenz 50 Explorer-Lizenzen und 200 Betrachter-Lizenzen hinzufügen, sind die folgenden Funktionen verfügbar:

- Keine Beschränkungen der Serverhardware
- Kein Gastzugriff
- 10 Creator-Lizenzen
- 50 Explorer-Lizenzen
- 200 Viewer-Lizenzen (Betrachterlizenzen)