---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 225c652962345c766e0d3d487b2da3e6dea49bc8494da9d310ff5310190a40b6
title: Hinzufügen vertrauenswürdiger IP-Adressen oder Hostnamen zu Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/trusted_auth_trustIP.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/trusted_auth_trustIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1acd10eb26eb50a72084bb38cae28804ab02c4402d1b8fef785eb5664bd6b874
description: Add trusted IP addresses or host names to Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen vertrauenswürdiger IP-Adressen oder Hostnamen zu Tableau Server

Der erste Schritt beim Einrichten der vertrauenswürdigen Authentifizierung ist, Tableau Server so zu konfigurieren, dass Anforderungen von einem oder mehreren Webservern erkannt und als vertrauenswürdig eingestuft werden.

1. Öffnen Sie TSM in einem Browser:
    
    https://<server\_name>:8850. Weitere Informationen finden Sie unter [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server-linux/de-de/sign_in_tsm.htm).
2. Klicken Sie auf der Registerkarte Konfiguration auf Benutzeridentität und Zugriff und klicken Sie dann auf Vertrauenswürdige Authentifizierung.
3. Geben Sie unter Vertrauenswürdige Authentifizierung für jeden vertrauenswürdigen Host den Namen oder die IP-Adresse ein und klicken Sie auf Hinzufügen:
    
    ![Screenshot "Konfigurieren der vertrauenswürdigen Authentifizierung"](/tableau/current/de-de/server-linux/de-de/Img/tsm-ui-trustedauth.png)
    
    **Hinweise:**  
    Die vorherigen Einstellungen werden vollständig durch die von Ihnen angegebenen Werte überschrieben. Wenn Sie eine bestehende Liste nur ergänzen möchten, müssen Sie daher die vollständige Liste der Hosts eingeben.  
      
    Statische IP-Adressen sind erforderlich. Die von Ihnen angegebenen Webserver müssen statische IP-Adressen verwenden, selbst wenn Sie Hostnamen verwenden.  
      
    Wenn sich zwischen dem Computer, der das vertrauenswürdige Ticket anfordert (einer der in Schritt 2 unter [Vertrauenswürdige Authentifizierung](https://help.tableau.com/current/server-linux/de-de/trusted_auth.htm) konfigurierten Computer), und Tableau Server ein oder mehrere Proxyserver befinden, müssen Sie diese mit der Option `tsm configuration set gateway.trusted` als vertrauenswürdige Gateways hinzufügen. Die Schritte finden Sie unter [Konfigurieren von Proxys und Lastenausgleichsmodulen für Tableau Server](https://help.tableau.com/current/server-linux/de-de/proxy.htm).
4. Geben Sie optional unter Tokenlänge einen Wert ein.
    
    Die Tokenlänge legt die Anzahl der Zeichen eines jeden vertrauenswürdigen Tickets fest. Die Standardeinstellung von 24 Zeichen ergibt eine Zufälligkeit von 144 Bit. Der Wert kann auf jede beliebige Ganzzahl zwischen 9 und 255 (einschließlich) festgelegt werden.
5. Klicken Sie nach Eingabe Ihrer Konfigurationsinformationen auf Ausstehende Änderungen speichern.
6. Klicken Sie oben auf der Seite auf Ausstehende Änderungen:
    
    ![Die Symbolleiste von Tableau Server Manager, in der angezeigt wird, dass es ausstehende Änderungen gibt.](/tableau/current/de-de/server-linux/de-de/Img/tsm-ui-pending-changes-btn.png)
7. Klicken Sie auf Änderungen anwenden und neu starten.

1. Geben Sie folgenden Befehl ein:
    
    tsm authentication trusted configure -th <trusted IP address or host name>
    
    Im obigen Befehl steht `<trusted IP address>` für eine kommagetrennte Liste der IPv4-Adressen oder Hostnamen der Webserver mit den Hostnamen bzw. IP-Adressen in Anführungszeichen.
    
    **Hinweis**: Die von Ihnen angegebenen Werte überschreiben alle vorhergehenden Einstellungen vollständig. Daher müssen Sie die vollständige Liste der Hosts im Befehl `tsm authentication trusted configure -th` einschließen. (Sie können die Liste der Hosts nicht ergänzen, indem Sie den Befehl `tsm authentication trusted configure -th` wiederholt ausführen.)
    
    Beispiel:
    
    tsm authentication trusted configure -th "192.168.1.101", "192.168.1.102", "192.168.1.103" 
    
    oder
    
    tsm authentication trusted configure -th "webserv1", "webserv2", "webserv3" 
    
    **Hinweise:**  
    Jeder Hostname bzw. jede IP-Adresse in der Liste muss in doppelte Anführungszeichen eingeschlossen sein; darauf muss ein Komma mit anschließendem Leerzeichen folgen.  
    Die von Ihnen angegebenen Webserver müssen statische IP-Adressen verwenden, selbst wenn Sie Hostnamen verwenden.
2. Wenn sich zwischen dem Computer, der das vertrauenswürdige Ticket anfordert (einer der in Schritt 2 unter [Vertrauenswürdige Authentifizierung](https://help.tableau.com/current/server-linux/de-de/trusted_auth.htm) konfigurierten Computer), und Tableau Server ein oder mehrere Proxyserver befinden, müssen Sie diese mit der Option `tsm configuration set gateway.trusted` als vertrauenswürdige Gateways hinzufügen. Die Schritte finden Sie unter [Konfigurieren von Proxys und Lastenausgleichsmodulen für Tableau Server](https://help.tableau.com/current/server-linux/de-de/proxy.htm).
3. Geben Sie folgenden Befehl ein, um die Änderungen in allen Server-Konfigurationsdateien zu speichern:
    
    tsm pending-changes apply
    
    Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply).
    
    Es gibt andere optionale Konfigurationen der vertrauenswürdigen Authentifizierung (Legacy-Support-, Protokoll- und Zeitüberschreitungseinstellungen), die Sie vornehmen können, indem Sie eine json-Datei an Tableau Server übermitteln. Siehe [trustedAuthenticationSettings-Entität](https://help.tableau.com/current/server-linux/de-de/entity_trusted_auth.htm).

Anschließend [konfigurieren Sie Ihren Webserver zum Empfang von Tickets von Tableau Server](https://help.tableau.com/current/server-linux/de-de/trusted_auth_webrequ.htm).