---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da390914a6cca8e5bbd5109e991a2a3b90a0ba086ff67532a04a84089b2d2e61
title: Agent-Vorfälle
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-incidents-agents-unlicensed.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-incidents-agents-unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 587acd50a8ed537630b90607a227c13ec3c1ab9f8e4768aaba8b06c872c107c0
description: Understand and resolve RMT agent incidents such as unlicensed agents.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Agent-Vorfälle

[Nicht lizenzierte Agenten](#Agents) (kritisch)

[Inkompatible Agentenversion](#Incompat) (kritisch)

[Fehler bei der Rotation der Anmeldeinformationen in der Nachrichtenwarteschlange des Agenten](#MQCredFail) (kritisch)

[Agent ausgefallen](#Agent) (Warnung)

In dem Bestreben, uns an unserem Unternehmenswert der Gleichstellung auszurichten, haben wir nicht-inklusive Terminologie wo immer möglich geändert. Da die Änderung von Begriffen an bestimmten Stellen zu einer grundlegenden Änderung führen kann, behalten wir die vorhandene Terminologie bei. Daher werden die Begriffe möglicherweise weiterhin in CLI-Befehlen und -Optionen, Installationsordnern, Konfigurationsdateien und an anderen Stellen angezeigt. Weitere Informationen finden Sie unter [Über Tableau-Hilfe](https://help.tableau.com/current/tableau/de-de/about-tableau-help.htm).

## Nicht lizenzierte Agenten

Vorfälle mit_Nicht lizenzierten Agenten_ werden als kritisch protokolliert, wenn wir feststellen, dass Ihr Tableau Server nicht ordnungsgemäß für die Verwendung von Tableau Resource Monitoring Tool lizenziert wurde.

Um einen Tableau Server mit Resource Monitoring Tool zu überwachen, muss Ihr Tableau Server mit dem Tableau Advanced Management lizenziert sein.

Im nicht lizenzierten Zustand sammeln Agenten keine Daten mehr und senden auch keine Daten an den RMT-Server. Sie können jedoch weiterhin die Daten anzeigen, die zuvor erfasst wurden, als die Umgebung ordnungsgemäß lizenziert war.

Erwerben Sie zum Beheben dieses Problems eine Lizenz für Tableau Server mit Advanced Management. Weitere Informationen finden Sie unter [Über Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server-linux/de-de/itm_intro.htm).

**Hinweis:** Es kann bis zu einer Stunde nach dem Hinzufügen einer gültigen Lizenz zu Tableau Server dauern, bis der Vorfall geklärt ist.

Es gibt andere mögliche Ursachen, die einen Vorfall vom Typ **Agents Unlicensed** verursachen können:

- Tableau Server-API-Anmeldeinformationen sind möglicherweise nicht korrekt. Überprüfen Sie auf der Umgebungskonfigurationsseite, ob der Benutzername und das Kennwort korrekt sind und ob das verwendete Konto die Rolle "Serveradministrator" in Tableau Server aufweist.
- Es kann keine Verbindung mit der REST API von Tableau Server hergestellt werden. Stellen Sie sicher, dass die REST API in Tableau Server aktiviert ist und dass Tableau Server ausgeführt wird.
    
    Wählen Sie zum Beheben des REST API-Verbindungsproblems im Menü **Admin** die Option **Environments** aus, klicken Sie in der zu ändernden Umgebung auf **Edit Environment**, und klicken Sie auf der Registerkarte **Environment Details** im rechts auf der Seite befindlichen Abschnitt **Tableau Server REST API** auf die Schaltfläche **Test Connection**.
- Der RMT-Server konnte keine Verbindung mit Tableau Server herstellen, was wahrscheinlich an einem Netzwerkverbindungs- oder einem ähnlichen Problem liegt.

## Inkompatible Agentenversion

Kompatibilitätsvorfälle mit Agenten werden als kritisch protokolliert, wenn mindestens ein Agent in der Umgebung eine Version verwendet, die nicht mit der RMT-Server-Version kompatibel ist.

Um das Problem zu beheben, müssen Sie sicherstellen, dass der Agent auf dem Stand einer Version ist, die mit der aktuellen RMT-Server-Version kompatibel ist.

Nutzen Sie eine der folgenden Lösungen, um dieses Problem zu beheben:

- Wir empfehlen, dass der RMT-Server und sämtliche Agenten auf dem gleichen Versionsstand sind.

- Wenn der Agent eine ältere Version als die kompatible Mindestversion verwendet, müssen Sie den Agenten mindestens auf die im Vorfallbericht aufgeführte kompatible Mindestversion aktualisieren.
- Wenn die Version des Agenten neuer als die RMT-Server-Version ist, empfehlen wir, den RMT-Server auch auf die gleiche neuere Version zu aktualisieren. Abhängig von der aktuellen Version müssen Sie möglicherweise andere Agenten aktualisieren.

### Upgrade von Agenten:

Gehen Sie wie folgt vor, um ein Upgrade des Agenten durchzuführen:

- 1. Kopieren Sie das Agent-Paket auf die Computer, auf denen die Agenten installiert sind. Agenten werden auf Tableau Server-Knotenpunkten installiert, die von Ihnen überwacht werden. Der Agent sollte auf dem gleichen Versionsstand wie der RMT-Server sein oder eine Version verwenden, die mit der RMT-Server-Version kompatibel ist. Die Vorfalldetails enthalten die kompatible Mindestversion.
    2. Beenden Sie den Resource Monitoring Tool\-Agentdienst auf allen Tableau Server-Knoten mit dem folgenden Befehl:
        
        `rmtadmin stop --agent`
    3. Führen Sie ein Upgrade aller Agenten durch, indem Sie den folgenden Befehl ausführen:
        
        **Für RHEL-ähnliche Verteilungen mit CentOS:**
        
        `sudo yum install <pathtoagentinstaller>/<tabrmt-agent-setup-<version>-x86_64.rpm>`
        
        `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
        
        **Für Ubuntu- und Debian-Distributionen:**
        
        Wenn Sie ein Upgrade von Version 2020.4 auf 2020.4.1 oder höher durchführen:
        
        `touch /tmp/tabrmt-agent-upgrading.txt && sudo apt install <tabrmt-agent-setup-<version>-amd_64.deb>`
        
        `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
        
        > [!IMPORTANT]
        > 
        > **Hinweis:** Der Touch-Befehl ist nur bei einem Upgrade von 2020.4 erforderlich. Wenn Sie den Touch-Befehl vor der Installation des Pakets nicht ausführen, wird Ihre vorhandene Resource Monitoring Tool\-Version vor dem Upgrade deinstalliert.
        
        Wenn Sie ein Upgrade von Version 2020.4.1 auf 2020.4.2 oder höher durchführen:
        
        `sudo apt install <pathtoagentinstaller>/<tabrmt-agent-setup-<version>-amd_64.deb>`
        
        `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
    4. Bestätigen Sie, dass der Agent ausgeführt wird und das Upgrade abgeschlossen wurde. Sie können den Registrierungsstatus des Agenten anzeigen, indem Sie zu **Admin** -> **Umgebungen** -> **Umgebung bearbeiten** -> Registerkarte **Server** navigieren, um eine vollständige Liste der Tableau Server-Knoten und den Status des Agenten anzuzeigen.

### Durchführen eines Upgrades des RMT-Servers

Führen Sie ein Upgrade des RMT-Servers durch, wenn mindestens ein Agent eine neuere Version verwendet.

Gehen Sie wie folgt vor, um ein Upgrade des RMT-Servers durchzuführen:

1. Kopieren Sie die neue Version des RMT-Server-Pakets auf den Computer, auf dem RMT Server installiert ist.
2. Beenden Sie den Resource Monitoring Tool auf dem RMT-Server mit dem folgenden Befehl:
    
    `rmtadmin stop --master`
3. Beenden Sie die Resource Monitoring Tool\-Agenten auf allen Tableau Server-Knoten mit dem folgenden Befehl:
    
    `rmtadmin stop --agent`
4. Es ist empfehlenswert, nach dem Stoppen der Dienste zu überprüfen, ob dann noch Resource Monitoring Tool\-Prozesse ausgeführt werden: also alle, die "tabrmt-agent" oder "tabrmt-master" enthalten. Dies gilt nicht für PostgreSQL oder RabbitMQ. Sie können den Status mit dem folgenden Befehl überprüfen:
    
    `rmtadmin status`
5. Führen Sie die Upgrade-Befehle auf dem RMT-Server aus. Dadurch wird die vorhandene Version auf die neue Version aktualisiert:
    
    Für RHEL-ähnliche Verteilungen mit CentOS:
    
    `sudo yum install <pathtomasterserverinstaller>/<tabrmt-master-setup-<version>-x86_64.rpm>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
    
    Für Ubuntu- und Debian-Distributionen:
    
    Wenn Sie ein Upgrade von Version 2020.4 auf 2020.4.1 oder höher durchführen:
    
    `touch /tmp/tabrmt-master-upgrading.txt && sudo apt install <tabrmt-master-setup-<version>-amd_64.deb>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
    
    > [!IMPORTANT]
    > 
    > **Hinweis:** Der Touch-Befehl ist nur bei einem Upgrade von 2020.4 erforderlich. Wenn Sie den Touch-Befehl vor der Installation des Pakets nicht ausführen, wird Ihre vorhandene Resource Monitoring Tool\-Version vor dem Upgrade deinstalliert.
    
    Wenn Sie ein Upgrade von Version 2020.4.1 auf 2020.4.2 oder höher durchführen:
    
    `sudo apt install <pathtomasterserverinstaller>/<tabrmt-master-setup-<version>-amd_64.deb>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
6. Vergewissern Sie sich, dass der Agent und der RMT-Server ausgeführt werden. Starten Sie den Agenten und RMT-Server, wenn diese nach Abschluss des Upgrades nicht automatisch neu gestartet werden.

## Fehler bei der Rotation der Anmeldeinformationen in der Nachrichtenwarteschlange des Agenten

Ab Version 2021.3 müssen die Anmeldeinformationen für Verbindungen zwischen Agent und Rabbit MQ aus Sicherheitsgründen für diesen Agent eindeutig sein. Die eindeutigen Anmeldeinformationen werden bei einer Neuinstallation erstellt oder beim Upgrade auf 2021.3 aktualisiert.

Wenn während des Upgrades Netzwerkprobleme auftreten, kann der Aktualisierungsprozess der Anmeldeinformationen fehlschlagen, was zu einem Bericht über einen kritischen Vorfall führt. Der Aktualisierungsvorgang wird dadurch jedoch nicht unterbrochen, sondern fortgesetzt. Nach Abschluss des Upgrades versucht das Resource Monitoring Tool täglich erneut, die eindeutigen Anmeldeinformationen zu erstellen. Für den anfänglichen Fehler und jeden weiteren fehlgeschlagenen Versuch wird ein Bericht über einen kritischen Vorfall erstellt. Während dieser Zeit arbeitet der Agent mit den vorherigen Anmeldeinformationen weiter, bis neue Anmeldeinformationen erstellt wurden.

Das Problem kann sich von selbst lösen, aber wenn es weiterhin besteht, gehen Sie wie folgt vor:

- Stellen Sie sicher, dass die Agenten eine Verbindung zum RMT-Server herstellen können.
- Prüfen Sie, ob es Probleme mit der Firewall zwischen Agent und RMT-Server gibt.

## Agent ausgefallen

Warnungen vom Typ "Agent ausgefallen" werden als kritisch protokolliert, wenn das Tableau Resource Monitoring Tool mit den Agenten auf Tableau Server nicht kommunizieren kann.

Gehen Sie wie folgt vor, um dieses Problem zu beheben:

1. Stellen Sie sicher, dass die Hardware, auf der die Agenten gehostet sind, ausgeführt wird und für die Kommunikation mit dem RMT-Server verfügbar ist.
2. Stellen Sie sicher, dass der Agentdienst erfolgreich registriert wurde und ausgeführt wird. Sie können den Registrierungsstatus des Agenten anzeigen, indem Sie zu **Admin** -> **Umgebungen** -> **Umgebung bearbeiten** -> Registerkarte **Server** navigieren, um eine vollständige Liste der Tableau Server-Knoten und den Status des Agenten anzuzeigen.

### Zeiten für Agentenabfrage und Vorfallerstellung

- Der Agent sendet alle 5 Minuten eine _Taktnachricht_ an den Resource Monitoring Tool\-Server.
- Der Resource Monitoring Tool\-Server überprüft, ob die neueste _Taktnachricht_ vom Agenten weniger als 15 Minuten alt ist.
    
    - Wenn die letzte vom Agenten empfangene _Taktnachricht_ weniger als 15 Minuten alt ist, gilt der Agent als online und es wird kein Vorfall erstellt und alle vorhandenen Vorfälle **Agent ausgefallen** werden gelöscht.
    - Wenn die letzte vom Agenten empfangene _Taktnachricht_ mehr als 15 Minuten alt ist, gilt dies als der erste fehlgeschlagene Versuch. Danach wird jede Minute zwei weitere Male eine Überprüfung durchgeführt. Wenn nach drei Versuchen (erster Versuch und zwei Wiederholungsversuche) immer noch keine aktuelle Taktnachricht vorliegt, wird ein Vorfall **Agent ausgefallen** erstellt.
    
    **Hinweis:** Basierend auf dem oben beschriebenen Abfrageintervall dauert es etwa 17 (15+1+1) Minuten, bis ein Vorfall **Agent ausgefallen** erstellt wird, nachdem der Agent offline ist.

## Wer kann dies tun?

Resource Monitoring Tool\-Administrator oder ein Resource Monitoring Tool\-Benutzer mit der Rolle **Server-/Umgebungsverwaltung**.