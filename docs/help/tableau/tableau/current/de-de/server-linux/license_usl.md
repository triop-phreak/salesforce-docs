---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25b2f2ac671b32cf5e547b872848b03060a1f0911f799f07d95794b5f1dcbbb4
title: Aktualisierbare Abonnementlizenzierung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/license_usl.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/license_usl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3b8a319bb59deae187f45cba6d650e13b40f525be9abeb843d2a360dd909d4c
description: Use Updatable Subscription Licensing (USL) to manage Tableau Server with a single key.
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisierbare Abonnementlizenzierung (USL)

Die aktualisierbare Abonnementlizenzierung (Updatable Subscription Licensing, USL) vereinfacht die Anforderungen der Lizenzverwaltung für Tableau Server. Damit ist es nicht mehr nötig, mehrere separate Produktschlüssel für verschiedene Produkttypen, Kapazitäten oder Abonnementlaufzeiten zu verwalten.

## Die Grundlagen von USL

Stattdessen werden alle lizenzierten Features und Attribute Ihrer Tableau-Bereitstellung (deren „Lizenzberechtigung“) als ein einziger einheitlicher Produktschlüssel bereitgestellt.

Darüber hinaus werden mit USL nachfolgende Lizenzverlängerungen, Add-ons und Berechtigungsänderungen gesammelt in Form von Aktualisierungen ausgeliefert. Diese werden laufend an diesem einzelnen, aktualisierbaren Produktschlüssel vorgenommen, sodass dieser immer die vollständige Lizenzberechtigung für die entsprechende Bereitstellung widerspiegelt.

Sie können sich die einzelnen Aktualisierungen wie das Hinzufügen einer Ebene neuer Attribute zu Ihrem vorhandenen Produktschlüssel vorstellen. Diese geschichteten Aktualisierungen verfügen jeweils über eine eindeutige zugehörige Aktivierungs-ID. Wenn Sie Ihre Serverinstallation mit dem Lizenzierungsdienst von Tableau synchronisieren (durch Aktivierung oder Aktualisierung Ihres Produktschlüssels), wird die neueste Aktivierungs-ID in Ihre lokale Serverinstallation abgerufen, um die aktualisierte Lizenzberechtigung Ihrer Bereitstellung anzugeben.

Der zum Abrufen der neuesten Aktivierungs-ID Ihres Produktschlüssels erforderliche Prozess unterscheidet sich je nach der Internetverbindung Ihrer Bereitstellung.

## Aktivierung in Online- oder verbundenen Umgebungen

In Online- oder verbundenen Umgebungen bleibt der USL-Produktschlüssel, der zum Aktivieren und Entsperren der Lizenzberechtigung für Ihre Bereitstellung verwendet wird, im zeitlichen Verlauf unverändert.

- Durch Aktivieren oder Aktualisieren des ursprünglichen USL-Produktschlüssels (im Tableau-Kundenportal als „Schlüsselname“ angegeben) ruft eine verbundene Umgebung automatisch die neueste aktuelle Aktivierungs-ID ab, die für Ihre Lizenzberechtigung verfügbar ist. Dies wird durch die Live-Kommunikation mit den gehosteten Lizenzierungsdiensten von Tableau ermöglicht.
- Bei Serverinstallationen, die für die Verwendung des ATR-Lizenzierungsdienstes (Authorization to Run) von Tableau konfiguriert sind, werden diese Aktualisierungen während der regelmäßigen Serverprüfungen beim ATR-Dienst im Hintergrund heruntergeladen.

## Aktivierung in Offline- oder nicht verbundenen Umgebungen

In Offline- oder nicht verbundenen Umgebungen kann der ursprüngliche USL-Produktschlüssel nicht verwendet werden, um automatisch neue Aktivierungs-IDs herunterzuladen, da keine direkte Kommunikation zwischen dem Server und den gehosteten Lizenzierungsdiensten von Tableau besteht.

- Stattdessen müssen Administratoren die neueste Aktivierungs-ID direkt über den Offline-Aktivierungsprozess von Tableau aktivieren, um Aktualisierungen an den Lizenzberechtigungen der Bereitstellung wiederzugeben.
- Sobald Ihrer Lizenzberechtigung eine neue Aktivierungs-ID hinzugefügt wurde, kann eine vorherige Aktivierungs-ID nicht mehr zur Aktivierung verwendet werden – sie ist dann funktionell veraltet.
- Zu diesem Zweck wird die aktuelle Aktivierungs-ID im Tableau-Kundenportal immer als „Offline Activation ID“ (Offline-Aktivierungs-ID) aufgeführt und in der Ansicht „Lizenzdetails“ für Ihren USL-Produktschlüssel entsprechend angezeigt.
- Da für jede Aktualisierung Ihrer Lizenzberechtigung eine neue Aktivierungs-ID generiert wird, ändert sich die Offline-Aktivierungs-ID im Laufe der Zeit immer wieder.

> [!IMPORTANT]
> 
> **Wichtig:** Für die Offline-Aktivierung von Tableau ist es erforderlich, dass Kunden die neueste Offline-Aktivierungs-ID verwenden, um eine neue Installation der Software zu aktivieren.

### Verwalten von Aktualisierungen von Lizenzberechtigungen in Offline-Umgebungen

Da es zum Aktivieren Ihres USL-Produktschlüssels in einer nicht verbundenen Umgebung erforderlich ist, die aktuelle Offline-Aktivierungs-ID zu verwenden, ist es wichtig, dass Sie Ihre aktuelle Offline-Aktivierungs-ID über das Tableau-Kundenportal abrufen, wenn Sie versuchen, eine neue oder vorhandene Installationen von Tableau Server zu aktivieren. Diese ID ist möglicherweise nicht mit der zuletzt verwendeten identisch.

Die Bereitstellungssysteme von Salesforce führen regelmäßige Synchronisierungen durch, um eine vollständige und korrekte Erfüllung sicherzustellen. Dadurch kann es vorkommen, dass eine neue Offline-Aktivierungs-ID für Ihre Lizenzberechtigung generiert wird, die in keiner Beziehung mit einem bestimmten Kaufvorgang oder einer bestimmten Abonnementverlängerung steht. Sehen Sie daher unbedingt im Kundenportal nach, _bevor_ Sie Änderungen an der aktiven Lizenzierung in Ihrer Bereitstellung vornehmen (z. B. bevor Sie neue Installationen der Serversoftware bereitstellen), um sich zu vergewissern, dass Sie die korrekte aktuelle Offline-Aktivierungs-ID verwenden und eine Aktivierung erfolgreich durchgeführt werden kann.

Nachfolgend sind einige wichtige Punkte zum Lebenszyklus der Offline-Aktivierungs-ID aufgeführt:

- Für eine erfolgreiche Aktivierung _ist immer Folgendes erforderlich_:
    
    1. Deaktivierung der bisherigen Offline-Aktivierungs-ID, und
    2. Aktivierung der aktuellen Offline-Aktivierungs-ID.
    
    Bei Serverinstallationen, die für die Verwendung von ATR (offline) konfiguriert sind, erfolgt die Deaktivierung der bisherigen Offline-Aktivierungs-ID automatisch.
- Durch Ausstellen einer neuen Offline-Aktivierungs-ID _wird verhindert_, dass Aktivierungen mit einer früheren Offline-Aktivierungs-ID durchgeführt werden.
    
    Konsultieren Sie aus diesem Grund unbedingt das Kundenportal, bevor Sie eine Lizenzaktualisierung in Ihrer Bereitstellung durchführen.
- Das Ausstellen einer neuen Offline-Aktivierungs-ID hat _keine Auswirkungen_ auf Serverumgebungen, in denen Sie Ihren USL-Produktschlüssel zuvor aktiviert haben.
    
    - Diese Installationen spiegeln Ihre aktualisierte Lizenzberechtigung erst wieder, wenn die neue Offline-Aktivierungs-ID direkt angewendet ist.

### Anweisungen zur USL-Offline-Aktivierung

**Hinweis**: Wenn Sie ATR verwenden und eine USL-Lizenz für Tableau Server aktivieren, können Sie entweder den Produkt**schlüsselnamen** oder die **Offline-Aktivierungs-ID** verwenden. Wir empfehlen, den Schlüsselnamen zu verwenden, da Sie die Offline-Aktivierungs-ID nicht ermitteln müssen.

So aktivieren Sie USL in einer Offline- oder nicht verbundenen Umgebung:

1. Identifizieren Sie den aktuellen Lizenzschlüssel oder die aktuelle Offline-Aktivierungs-ID für Ihre Tableau Server-Bereitstellung.
    
    Sie finden die Offline-Aktivierungs-ID im Tableau-Kundenportal, indem Sie zu dem Bereich Lizenzen navigieren und auf Ihren USL-Produktschlüssel klicken, um die Ansicht „Lizenzdetails“ zu öffnen. Die 20-stellige Zeichenfolge trägt die Bezeichnung "Offline Activation ID" (Offline-Aktivierungs-ID). Weitere Informationen finden Sie im Knowledgebase-Artikel [Find the Correct Key to Offline Activate on Tableau Server](https://kb.tableau.com/articles/HowTo/Find-the-Correct-Key-to-Offline-Activate-on-Tableau-Server?lang=de-de) (Finden des richtigen Schlüssels zur Offline-Aktivierung auf Tableau Server).
2. Aktivieren Sie den Produktschlüssel oder die Offline-Aktivierungs-ID in Tableau Server, je nach Ihrer Aktivierungsmethode.
    
    Führen Sie die Schritte zur Offline-Aktivierung von Tableau Server aus (die gelten sowohl für USL- als auch für Pre-USL-Produktschlüssel), die unter [Offline-Aktivieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/activate_off.htm) aufgeführt sind.

### Aktualisierungen der USL-Offline-Lizenzberechtigung

Die für Änderungen Ihrer Lizenzberechtigung in einer Offlineumgebung erforderlichen Schritte hängen von Ihrer Aktivierungsmethode (ATR oder Legacy-FNO) und Ihrer Tableau Server-Version ab.

- ATR _und_ Version 2023.1.0 oder höher:
    
    Offline-Aktivierung bei Lizenzänderungen mit ATR wird nicht unterstützt. Lizenzen müssen lokal aus der Tableau Server-Installation entfernt werden, und der Support muss die Lizenz manuell deaktivieren. Weitere Informationen finden Sie im Knowledge-Artikel [2023.1 Offline-Deaktivierung mit Tableau Server ATR ist nicht verfügbar](https://help.salesforce.com/s/articleView?id=001534333&type=1).
- Legacy-FNO-Aktivierung _oder_ alle Versionen vor 2023.1.0:
    
    1. Rufen Sie die aktuelle Offline-Aktivierungs-ID aus dem Kundenportal ab.
    2. Beenden Sie Tableau Server:
        
        tsm stop
    3. Führen Sie eine Offline-Deaktivierung des vorhandenen, aktivierten Schlüssels auf dem Server aus. Diese Offline-Aktivierungs-ID ist in Ihrer Umgebung jetzt veraltet. Durch die Offline-Deaktivierung wird eine Rücksendeanforderungsdatei erstellt. Speichern Sie diese Datei. Sie benötigen sie für einen zukünftigen Schritt.
    4. Starten Sie eine Offline-Aktivierungsanfrage für die neue Offline-Aktivierungs-ID. Dadurch wird eine Aktivierungsanfrage generiert. Speichern Sie diese Datei für den nächsten Schritt.
    5. Übertragen Sie sowohl die Rücksendeanforderungsdatei als auch die Aktivierungsanfragedatei auf einen Computer mit Internetzugang.
    6. Navigieren Sie zur [Seite „Offline-Aktivierung“](https://www.tableau.com/de-de/support/activation), und führen Sie zwei Anfragen in dieser Reihenfolge aus:
        
        1. Laden Sie die Rücksendeanforderungsdatei hoch, und laden Sie die Antwortdatei herunter. Speichern Sie sie, und fahren Sie fort.
        2. Laden Sie die Aktivierungsanfragedatei hoch und laden Sie die Antwortdatei herunter. Speichern Sie sie, und fahren Sie fort.
    7. Übertragen Sie die Antwortdatei auf die Rücksendeanforderung und auf die Aktivierungsanfrage auf den nicht verbundenen Tableau Server-Computer.
    8. Wenden Sie die Rücksendeanforderung-Antwortdatei an.
    9. Wenden Sie die Aktivierungsanfrage-Antwortdatei an.
    10. Starten Sie Tableau Server:
        
        tsm start