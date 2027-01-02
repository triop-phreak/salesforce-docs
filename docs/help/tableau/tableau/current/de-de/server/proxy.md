---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d22b07008ee0032ff9bf50e9b69a732215b77058620faca8e075318300dcefea
title: Konfigurieren von Proxys und Lastenausgleichsmodulen für Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/proxy.md
canonical_url: https://help.tableau.com/current/server/de-de/proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f753633d0f55c5a41744c69b5d30c76aef723a6cc02ce0414a7e9b29ea593c9b
description: Configure forward proxies, reverse proxies, and load balancers for Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Proxys und Lastenausgleichsmodulen für Tableau Server

In den meisten Unternehmen muss Tableau Server auf das Internet zugreifen können.Tableau Server wurde für den Betrieb in einem geschützten internen Netzwerk entwickelt.Richten Sie Tableau Server nicht direkt online oder in einer DMZ ein.Stattdessen sollte die gesamte Kommunikation zwischen Ihrem Netzwerk und dem Internet über Proxyserver übermittelt werden.Forward-Proxyserver vermitteln den Datenverkehr im Netzwerk mit Zielen im Internet.Reverse-Proxyserver und Lastenausgleichsmodule leiten den Datenverkehr aus dem Internet an Ziele innerhalb des Netzwerks.

## Zielgruppe dieses Artikels

Dieser Artikel richtet sich an IT-Experten, die mit allgemeinen Netzwerk-, Lastenausgleichs- und Gateway-Proxy-Lösungen vertraut sind.In diesem Artikel wird beschrieben, wie und wann Tableau Internetzugriff benötigt. Sie erfahren außerdem, wie Sie Ihr Netzwerk und Tableau konfigurieren müssen, damit Proxyserver und Lastenausgleichsmodule für den Zugang zum und vom Internet verwendet werden können.Es stehen zahlreiche Lösungen von Drittanbietern zur Auswahl; dieser Artikel ist daher zwangsläufig eher allgemein gehalten.

Lesen Sie vor dem Konfigurieren eines Proxyservers [Kommunizieren mit dem Internet](https://help.tableau.com/current/server/de-de/plan_network.htm).

## Konfigurieren eines Forward-Proxyservers

Damit die Datenübertragung von Tableau Server an das Internet möglich wird, stellen Sie Tableau Server hinter einem Forward-Proxyserver bereit.Wenn Tableau Server auf das Internet zugreifen muss, wird diese Anforderung nicht direkt an das Internet gesendet.Stattdessen gelangt die Anforderung an den Forward-Proxy, der diese Anforderung wiederum weiterleitet.Forward-Proxys unterstützen Administratoren beim Verwalten des Datenverkehrs in Richtung Internet für Aufgaben wie Lastenausgleich, Blockieren des Zugriffs auf Sites usw.

Wenn ein Forward-Proxy zum Einsatz kommt, müssen Sie die Tableau Server-Computer im Netzwerk so konfigurieren, dass der Datenverkehr an den Forward-Proxy gesendet wird.Tableau Server unterstützt weder Pass-through noch manuelle Proxy-Authentifizierung.

Wenn Sie die OpenID-Authentifizierung mit einer Forward-Proxy-Lösung verwenden, sind zusätzliche Konfigurationen erforderlich.Siehe [Konfigurieren von OpenID für die Verwendung eines Forward-Proxys](https://help.tableau.com/current/server/de-de/openid_auth_server_config.htm#Configur).

### Konfigurieren von Tableau Server auf Windows für die Verwendung eines Forward-Proxys

Die Schritte zum Konfigurieren von Internetoptionen auf dem Tableau Server-Computer sind davon abhängig, welches der folgenden Szenarien Ihr Unternehmen beschreibt:

- **Ihr Unternehmen nutzt keine Forward-Proxylösung**.Wenn in Ihrem Unternehmen keine Proxylösung genutzt wird und der Computer, auf dem Tableau Server installiert werden soll, auf das Internet zugreifen kann, müssen Sie die hier angegebenen Verfahren nicht ausführen.
- **Eine Proxylösung ist bereitgestellt, und die Verbindungseinstellungen sind in automatischen Konfigurationsdateien definiert**.Wenn in Ihrem Unternehmen die Internetverbindungsdaten in automatischen Konfigurationsdateien (z. B. PAC- oder `.ins`\-Dateien) definiert sind, können Sie diese Angaben unter Windows im Dialogfeld "Einstellungen für lokales Netzwerk" festlegen.Weitere Informationen finden Sie auf der Microsoft-Support-Website unter [Aktivieren der automatischen Erkennung und Konfiguration der Browsereinstellungen](https://technet.microsoft.com/de-de/library/bb496465.aspx).
- **Eine Proxylösung ist bereitgestellt, jedoch keine automatischen Konfigurationsdateien**.Für dieses Szenario müssen Sie LAN-Einstellungen auf einem Windows-Computer vornehmen, auf dem Tableau Server läuft, damit Verbindungen mit Ihrem Proxyserver das Konto "Als Benutzer ausführen" als Sicherheitskontext verwenden.Sie müssen außerdem den `localhost` und andere interne Tableau Server-Instanzen als Ausnahmen konfigurieren.

In der folgenden Prozedur werden die Schritte für das letzte Szenario beschrieben – eine Proxy-Lösung ohne automatische Konfigurationsdateien, wobei Tableau Server auf dem Windows-Server ausgeführt wird.

**Hinweis**:Wenn Sie mit einer verteilten Installation von Tableau Server arbeiten, führen Sie die nachfolgenden Verfahren auf dem Ausgangsserverknoten und auf allen weiteren Knoten aus.

#### Schritt 1: Hinzufügen des Kontos „Als Dienst ausführen“ zu der lokalen Administratorgruppe

Um diesen Vorgang auszuführen, müssen Sie sich bei dem Tableau Server-Computer mit dem Konto „Als Dienst ausführen“ anmelden.Standardmäßig wird die Richtlinie „lokal anmelden“ nicht für das Konto „Als Dienst ausführen“ angewendet.Deshalb müssen Sie das Konto „Als Dienst ausführen“ der lokalen Administratorgruppe temporär hinzufügen.

Wenn Sie Tableau Server noch nicht auf dem Computer installiert haben, beachten Sie [Ändern des „Ausführen als“-Dienstkontos](https://help.tableau.com/current/server/de-de/runas_acct.htm).Wenn Sie Tableau Server bereits installiert und das Konto „Ausführen als Dienst“ konfiguriert haben, können Sie sich bei TSM-Webbenutzeroberfläche anmelden und den Namen des Kontos „Ausführen als Dienst“ angeben.Das Konto „Als Dienst ausführen“ von Tableau Server ist auf der Registerkarte Sicherheit im Konfigurationsfenster der Konfiguration aufgeführt.Siehe [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server/de-de/sign_in_tsm.htm).

Fügen Sie der lokalen Administratorgruppe das Konto „Als Dienst ausführen“ hinzu, indem Sie den Schritten auf der Microsoft-Website [Hinzufügen eines Mitglieds zu einer lokalen Gruppe](https://technet.microsoft.com/de-de/library/cc739265\(v=ws.10\).aspx) folgen.Sobald die Forward-Proxydaten dekoriert sind, können Sie das Konto „Als Dienst ausführen“ aus der Gruppe der lokalen Administratoren entfernen.

#### Schritt 2: Konfigurieren des Proxyservers in den Windows LAN-Einstellungen

1. Melden Sie sich mit dem Konto „Als Dienst ausführen“ beim Computer an, auf dem Tableau Server installiert ist oder installiert werden soll.
2. Öffnen Sie das Dialogfeld LAN-Einstellungen (Local Area Network).(Am schnellsten gelangen Sie zu diesem Dialogfeld, wenn Sie `Internet Options` in das Suchfeld im Windows-Startmenü eingeben.Klicken Sie im Dialogfeld Internetoptionen auf die Registerkarte Verbindungen und dann auf LAN-Einstellungen.)
3. Wählen Sie unter Proxyserver die Option Proxyserver für LAN verwenden aus, geben Sie die Adresse und den Port für den Proxyserver ein, und wählen Sie anschließend Proxyserver für lokale Adressen umgehen aus.

![Ein Dialog mit Optionen zum Konfigurieren eines lokalen Netzwerks (LAN).](/tableau/current/de-de/server/de-de/Img/proxy_forward_ie_lan_settings_config.png)

Lassen Sie dieses Dialogfeld geöffnet, und gehen Sie weiter zum nächsten Schritt.

#### Schritt 3: Hinzufügen von Ausnahmen zur Umgehung des Proxyservers

Sie nehmen bestimmte Ausnahmen in diese Proxykonfiguration auf, damit die internen Datenübertragungen in einem lokalen Tableau Server-Cluster (unabhängig davon, ob dieser Cluster bereits vorhanden ist oder erst später angelegt wird) nicht an den Proxyserver weitergeleitet werden.

1. Klicken Sie im Dialogfeld "LAN-Einstellungen" auf Erweitert.(Diese Schaltfläche ist nur verfügbar, wenn Sie die Option zur Verwendung eines Proxyservers für LAN ausgewählt haben.)
2. Geben Sie im Dialogfeld Proxy-Einstellungen im Feld Ausnahmen Folgendes ein:
    
    - `localhost`
    - Die Servernamen und IP-Adressen von anderen Tableau Server-Computern in demselben Cluster.
    
    Verwenden Sie Semikolons, um die einzelnen Elemente zu trennen.
3. Schließen Sie die Dialogfelder "Proxy-Einstellungen" und "Einstellungen für lokales Netzwerk".
4. Klicken Sie im Dialogfeld Interneteigenschaften auf OK, um die Einstellungen zu übernehmen.

Bleiben Sie bei dem Computer angemeldet, und gehen Sie zum nächsten Schritt weiter.

#### Schritt 4: Sicherstellen, dass die Proxyeinstellungen nicht mit den Windows-Umgebungsvariablen in Konflikt stehen

In einigen Organisationen werden die Einstellungen des Weiterleitungsproxys als Umgebungsvariablen im Windows-Betriebssystem konfiguriert.Wenn solche Einstellungen auf dem Computer konfiguriert werden, auf dem Tableau Server ausgeführt wird, müssen Sie sicherstellen, dass sie nicht mit den hier vorgenommenen Konfigurationen in Konflikt geraten.

Diese Überprüfung ist wichtig, wenn Ihr Tableau Server für ATR-Lizenzierung aktiviert ist.ATR-Lizenzierung ist standardmäßig in Tableau Server 2021.4 und höher aktiviert.

1. Geben Sie auf dem Computer, auf dem Tableau Server ausgeführt wird, "erweiterte Systemeinstellungen" in das Suchfeld ein, und drücken Sie dann die Eingabetaste, um das Feld **Systemeigenschaften** zu öffnen.
2. Klicken Sie auf der Registerkarte **Fortgeschritten** auf **Umgebungsvariablen**.
3. Führen Sie im Feld **Systemvariablen** einen Bildlauf durch.
    
    Wenn `http_proxy` oder `https_proxy` angegeben wurde, stellen Sie sicher, dass die Werte nicht mit der Proxyserveradresse in Konflikt geraten, die Sie im vorherigen Schritt konfiguriert haben.
    
    - Wenn die vorhandenen Einstellungen in keinem Konflikt stehen, setzen Sie den Vorgang in "Schritt 5: Testen der Proxykonfiguration" fort.
    - Wenn sich die vorhandenen Einstellungen widersprechen, erstellen Sie eine neue Variable mit dem Namen `no_proxy` und geben Sie ein:
        
        - Hostname,
        - IP-Adresse
        
        Beispiel: `localhost,192.168.0.10`.Weitere Informationen dazu finden Sie im Microsoft MSDN-Artikel [Festlegen von Umgebungsvariablen](https://msdn.microsoft.com/de-de/library/hh272656\(v=vs.120\).aspx).
4. Klicken Sie auf **OK**.

#### Schritt 5: Überprüfen, ob die WinHTTP-Proxy-Einstellungen nicht in Konflikt mit den Windows-LAN-Einstellungen stehen

Wenn Server-ATR aktiviert ist (in Tableau Server 2021.4 oder höher ist es standardmäßig aktiviert), überprüfen Sie, ob der WinHTTP-Proxy konfiguriert ist und nicht mit den Windows-LAN-Einstellungen in Konflikt steht.

1. Melden Sie sich mit dem Konto „Als Dienst ausführen“ beim Computer an, auf dem Tableau Server installiert ist oder installiert werden soll.
2. Öffnen Sie die Eingabeaufforderung und verwenden Sie den folgenden Befehl, um die aktuelle Konfiguration zu bestätigen:
    
    `netsh winhttp show proxy`
3. Konfigurieren Sie den Proxy für WinHTTP mit einer der folgenden Methoden:
    
    - Verwenden Sie den folgenden Befehl, wenn Sie die Konfiguration aus den Windows LAN-Einstellungen importieren:
        
        `netsh winhttp import proxy source=ie`
    - Verwenden Sie den folgenden Befehl, um den WinHTTP-Proxy separat zu konfigurieren:
        
        `netsh winhttp set proxy _<proxy server>__<proxy bypass list>_`
    
    Weitere Informationen finden Sie unter [Konfigurieren Sie den Proxyserver manuell mit dem Befehl netsh](https://docs.microsoft.com/de-de/microsoft-365/security/defender-endpoint/configure-proxy-internet?view=o365-worldwide#configure-the-proxy-server-manually-using-netsh-command) auf der Microsoft-Website.
4. Stellen Sie sicher, dass die Proxy-Einstellungen nicht mit anderen Windows-Proxy-Konfigurationen in Konflikt stehen.

#### Schritt 6: Testen der Proxy-Konfiguration

Bleiben Sie zum Testen der neuen Konfigurationen mit dem Konto "Als Dienst ausführen" angemeldet, öffnen Sie auf dem Tableau Server-Computer einen Webbrowser und testen Sie die folgenden Tableau-URLs:

[`https://mapsconfig.tableau.com/v1/config.json`](https://mapsconfig.tableau.com/v1/config.json)und [`https://api.mapbox.com/`](https://api.mapbox.com/) fordern Sie auf, eine JSON-Datei herunterzuladen.

#### Schritt 7: Das Konto "Als Dienst ausführen" aus der lokalen Administratorgruppe entfernen

Nachdem Sie die Proxyeinstellungen getestet haben, entfernen Sie das Konto „Als Dienst ausführen“ aus der lokalen Administratorgruppe.Wenn das Konto „Als Dienst ausführen“ in der Administratorgruppe belassen wird, werden die Berechtigungen der Gruppe „Als Dienst ausführen“ erweitert, was ein Sicherheitsrisiko darstellt.

Starten Sie Tableau Server erneut, um sicherzustellen, dass alle Änderungen implementiert wurden.

## Bericht über Serverabstürze

Wenn Ihre Organisation einen Proxyserver zum Herstellen einer Verbindung mit dem Internet verwendet, müssen Sie den Bericht über Abstürze von Tableau Server für die Verwendung des Proxys konfigurieren.Auch wenn Sie Tableau Server bereits für die Verwendung eines Proxys konfiguriert haben, müssen Sie den Bericht über Serverabstürze separat konfigurieren.Informationen zum Konfigurieren des Proxys für den Server-Absturzbericht finden Sie unter [Konfigurieren von Server-Absturzberichten](https://help.tableau.com/current/server/de-de/crashdata_server_config_keys.htm).

## Funktionsweise eines Reverse-Proxyservers und eines Lastenausgleichsmoduls in Tableau Server

Reverse-Proxyserver und Lastenausgleichsmodule sind Server, die Anforderungen von externen (Internet-)Clients empfangen und an Tableau Server weiterleiten.Mithilfe dieser Lösungen ist Tableau Server im Internet verfügbar, ohne dass die jeweilige IP-Adresse des Tableau Servers im Internet offengelegt werden muss.Diese Lösungen können auch als Authentifizierungs- und Pass-Through-Einrichtungen eingesetzt werden, sodass keine Daten an Orten gespeichert werden, auf die Personen außerhalb des Unternehmens zugreifen können.Diese Voraussetzung kann für Organisationen wichtig sein, die verschiedenen Datenschutzrichtlinien wie PCI, HIPAA oder SOX unterliegen.

Im folgenden Diagramm wird der Kommunikationspfad veranschaulicht, der durchlaufen wird, wenn ein Client eine Anforderung an Tableau Server richtet, der für die Zusammenarbeit mit einem Reverse-Proxyserver und/oder einem Lastenausgleichsmodul konfiguriert ist.

![Diagramm des Datenflusses zwischen einem Computer, der Cloud und einem Server.](/tableau/current/de-de/server/de-de/Img/everybody_client_access_reverse_proxy.PNG)

1. Ein externer Client initiiert eine Verbindung mit Tableau Server.Der Client verwendet die öffentliche URL, die für den Reverse-Proxyserver/das Lastenausgleichsmodul konfiguriert wurde, beispielsweise `https://tableau.example.com`.(Der Client weiß nicht, dass er auf einen Reverse-Proxy/ein Lastenausgleichsmodul zugreift.)
2. Der Reverse-Proxy ordnet diese Anforderung wiederum einer Anforderung an Tableau Server zu.In manchen Fällen kann der Reverse-Proxyserver so konfiguriert sein, dass die Authentifizierung des Clients (mit SSL/TLS) eine Vorbedingung für das Weitergeben der Anforderung an Tableau Server ist.
3. Tableau Server ruft die Anforderung ab und sendet seine Antwort an den Reverse-Proxy/das Lastenausgleichsmodul.
4. Der Reverse-Proxy/das Lastenausgleichsmodul sendet den Inhalt zurück an den Client.Der Client hatte nur eine Interaktion mit Tableau Server und wird nicht darüber informiert, dass die Kommunikation durch einen zwischengeschalteten Server vermittelt wurde.

## TLS/SSL

Abhängig von Ihrem Gateway könnte es empfehlenswert sein, Ihre Reverse-Proxy- und Lastenausgleichsserver so konfigurieren, dass TLS/ SSL für den gesamten Datenverkehr verwendet wird, der nicht aus Ihrem Netzwerk stammt.Dadurch können der Datenschutz, die Inhaltsintegrität und Authentifizierung sichergestellt werden.Sofern Sie keine weiteren Sicherheitsmaßnahmen zum Schützen des Datenverkehrs zwischen Ihrem Internet-Gateway und Tableau Server bereitgestellt haben, sollten Sie zudem SSL zwischen dem Gateway-Proxy und Tableau Server konfigurieren.Den Datenverkehr zwischen Tableau-Servern und anderen internen Computer können Sie mit internen oder selbstsignierten Zertifikaten verschlüsseln.

## Mobiler Zugriff

Tableau Server fügt einen X-Header zu allen HTTP-Antworten für Tableau Mobile-Sitzungen hinzu.Die meisten Proxylösungen behalten die X-Header standardmäßig bei.Wenn Ihre Gateway-Lösung X-Header nicht beibehält, müssen Sie Ihren Proxyserver und Ihr Lastenausgleichsmodul so konfigurieren, dass der folgende Header für alle HTTP-Antworten für Mobile-Clientsitzungen beibehalten wird: `X-Tableau: Tableau Server`.

Wenn Sie die Authentifizierung am Gateway konfiguriert haben, muss Ihr Proxyserver/Lastenausgleichsmodul auf Tableau Mobile-HTTP-Anforderungen mit einer HTTP 302-Antwort reagieren.In der 302-Antwort muss eine Umleitung zu Anmeldeseite des Identitätsanbieters enthalten sein.Ein die Authentifizierungssequenz 302 beschreibendes Diagramm finden Sie in der [Tableau Mobile-Authentifizierungssequenz](https://community.tableau.com/s/question/0D54T00000G54tDSAR/tableau-mobile-reverse-proxy-authentication-sequence) in der Tableau-Community.

## Reverse-Proxy, Lastenausgleichsmodul und Benutzerauthentifizierung

Tableau Server authentifiziert stets alle Benutzer.Ein Benutzer wird also in jedem Fall in Tableau Server authentifiziert, selbst wenn Sie eingehende Verbindungen am Gateway Ihres Unternehmens authentifizieren.

Die Benutzerauthentifizierung mit einer Gateway-Lösung wird jedoch nicht von allen Clients unterstützt:

- Bei unterstützten Webbrowsern können Sie SAML, OpenID Connect, Kerberos, Trusted Tickets oder die manuelle Authentifizierung über einen Reverse-Proxy/ein Lastenausgleichsmodul verwenden.
- Tableau Mobile unterstützt SAML oder die manuelle Authentifizierung über einen Reverse-Proxy/ein Lastenausgleichsmodul.Die iOS-Version von Tableau Mobile unterstützt zusätzlich Kerberos mit einem Reverse-Proxy/Lastenausgleichsmodul.Es gilt dieselbe Empfehlung wie oben.
- Tableau Prep unterstützt nicht die Authentifizierung mit einem Reverse-Proxy oder Lastenausgleichsmodul.Für Remote-Zugriff verwenden Sie eine VPN-Lösung oder konfigurieren Sie Ihre Gateway-Dienste so, dass Datenverkehr von Tableau Prep zur Authentifizierung direkt an Tableau Server geleitet wird.
- Tableau Desktop unterstützt die Authentifizierung mit einem Reverseproxy, vorausgesetzt, dass ein Authentifizierungsmodul eine Vorauthentifizierung auf dem Reverseproxy durchführt, bevor der Datenverkehr zur endgültigen Authentifizierung zu Tableau Server weitergeleitet wird.Weitere Informationen finden Sie unter [Teil 5 – Konfigurieren der Webschicht](https://help.tableau.com/current/guides/enterprise-deployment/de-de/edg_part5.htm) im _Bereitstellungshandbuch zu Tableau Server Enterprise_ und unter [Konfigurieren des Authentifizierungsmoduls mit Independent Gateway](https://help.tableau.com/current/server/de-de/server_tsig_configure_auth_mod.htm).

Wenn Ihr Unternehmen die Authentifizierung über Active Directory durchführt:

- Active Directory mit aktivierter automatischer Anmeldung (SSPI) wird mit einem Reverse-Proxy nicht unterstützt.
- Tableau Server muss für die Verwendung von Reverse-Proxy konfiguriert werden, bevor Sie die Konfiguration von Tableau Server für Kerberos vornehmen.Weitere Informationen finden Sie unter [Konfigurieren von Kerberos](https://help.tableau.com/current/server/de-de/config_kerberos.htm).

## Konfigurieren von Tableau Server für die Verwendung mit einem Reverse-Proxyserver und/oder Lastenausgleichsmodul

Vor dem Konfigurieren von Tableau Server müssen Sie die folgenden Informationen über die Proxyserverkonfiguration sammeln.Zum Konfigurieren von Tableau Server dient der Befehl `tsm configuration set`.Die erforderlichen Informationen entsprechen den Optionen, die Sie benötigen, wenn Sie `tsm` ausführen.

Der Großteil der folgenden TSM-Optionen wird auch für die Konfiguration von Tableau Server-Bereitstellungen verwendet, die hinter einem Lastausgleich arbeiten.Weitere Informationen finden Sie unter [Hinzufügen eines Lastenausgleichs](https://help.tableau.com/current/server/de-de/distrib_lb.htm).

<table class="simple-table"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><thead><tr><th>Element</th><th>Beschreibung</th><th>Entspricht der Option <code>tsm configuration set</code></th></tr></thead><tbody><tr><td style="font-weight: normal;"><span style="font-weight: normal;">IP-Adresse</span> oder <code>CNAME</code></td><td><p>Für diese Option können Sie entweder eine IP-Adresse oder einen CNAME eingeben.</p><p>Die öffentliche IP-Adresse(n) des Proxyservers und Lastenausgleichsmoduls.Die IP-Adresse muss im IPv4-Format angegeben werden, beispielsweise <code>203.0.113.0</code>, und es muss sich um eine statische IP handeln.</p><p>Falls Sie keine statische IP-Adresse angeben können oder mit Cloud-Proxys oder mit externem Lastausgleich arbeiten, können Sie den DNS-Wert des CNAME (kanonischer Name) angeben, der von Clients zur Herstellung einer Verbindung mit Tableau Server verwendet wird.Dieser CNAME-Wert muss zur Kommunikation mit Tableau Server auf Ihrer Reverse-Proxy-Lösung konfiguriert werden.</p></td><td><code>gateway.trusted</code></td></tr><tr><td>Vollqualifizierter Domänenname (Fully Qualified Domain Name, FQDN)</td><td>Der FQDN, den Personen verwenden, um Tableau Server zu erreichen, beispielsweise <code>tableau.example.com</code>.Tableau Server unterstützt für diese Option keinen Kontextwechsel.Die folgende URL wird beispielsweise nicht unterstützt: <code>example.com/tableau</code>.</td><td><code>gateway.public.host</code></td></tr><tr><td>Nicht-FQDN</td><td>Alle Unterdomänennamen für den Proxyserver oder das Lastenausgleichsmodul.Im Beispiel <code>tableau.example.com</code> lautet der Unterdomänenname <code>tableau</code>.</td><td><code>gateway.trusted_hosts</code></td></tr><tr><td>Aliasse</td><td>Alle öffentlichen alternativen Namen für den Proxyserver oder das Lastenausgleichsmodul.In den meisten Fällen werden Aliasse mithilfe von CNAME-Werten zugewiesen.Zum Beispiel ein Proxyserver mit dem Namen <code>bigbox.example.com</code> und CNAME-Einträgen von <code>ftp.example.com</code> und <code>www.example.com</code></td><td><code>gateway.trusted_hosts</code></td></tr><tr><td>Ports</td><td>Portnummern für den Datenverkehr vom Client zum Reverse-Proxyserver.</td><td><p><code>gateway.public.port</code></p></td></tr></tbody></table>

Führen Sie bei Verwendung einer verteilten Installation von Tableau Server die folgenden `tsm` \-Befehle auf dem anfänglichen Knoten in Ihrem Cluster aus.

1. Legen Sie mit dem folgenden Befehl den FQDN fest, mit dem die Clients eine Verbindung zu Tableau Server über den Proxyserver und/oder das Lastenausgleichsmodul herstellen sollen, wobei `name` den FQDN bezeichnet:
    
    `tsm configuration set -k gateway.public.host -v "_name_"`
    
    Wenn Tableau Server beispielsweise durch Eingabe von `https://tableau.example.com` in den Browser erreicht wird, geben Sie folgenden Befehl ein:
    
    `tsm configuration set -k gateway.public.host -v "tableau.example.com"`
2. Legen Sie mit dem folgenden Befehl die Adresse oder den CNAME des Proxyservers und/oder des Lastenausgleichsmoduls fest, wobei `server_address` die IPv4-Adresse bzw. den CNAME-Wert bezeichnet:
    
    `tsm configuration set -k gateway.trusted -v "_server_ip_address_"`
    
    Wenn Ihr Unternehmen mehrere Proxyserver und/oder Lastenausgleichsmodule nutzt, geben Sie mehrere IPv4-Adressen ein (jeweils durch Komma getrennt).IP-Adressbereiche werden nicht unterstützt.Zum Optimieren des Start- und Initialisierungsvorgangs für Tableau Server beschränken Sie die Anzahl der Einträge unter `gateway.trusted` auf ein Minimum.
3. Geben Sie den folgenden Befehl ein, um alternative Namen für den Proxyserver/das Lastenausgleichsmodul anzugeben, beispielsweise den zugehörigen FQDN, Nicht-FQDNs und Aliasse.Wenn mehr als ein Name vorliegt, dann trennen Sie die Namen mit einem Komma.
    
    `tsm configuration set -k gateway.trusted_hosts -v "_name1_, _name2_, _name3_"`
    
    Beispiel:
    
    `tsm configuration set -k gateway.trusted_hosts -v "proxy1.example.com, proxy1, ftp.example.com, www.example.com"`
4. Wenn der Proxyserver per SSL mit dem Internet kommuniziert, geben Sie mit dem folgenden Befehl in Tableau an, dass der Reverse-Proxyserver den Port 443 anstelle des Ports 80 verwendet:
    
    `tsm configuration set -k gateway.public.port -v 443`
    
    **Hinweis:** Wenn der Proxyserver SSL zur Kommunikation mit Tableau Server verwendet, muss SSL für Tableau Server konfiguriert und aktiviert sein.
5. Geben Sie den folgenden Befehl ein, um die Konfigurationsänderung zu übernehmen:
    
    `tsm pending-changes apply`
    
    Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server/de-de/cli_pending-changes.htm#pending-changes-apply).

## Konfigurieren des Reverse-Proxyservers oder des Lastenausgleichsmoduls für die Verwendung mit Tableau Server

Wenn ein Client über einen Reverse-Proxy oder ein Lastenausgleichsmodul auf Tableau Server zugreift, müssen bestimmte Meldungskopfzeilen beibehalten (oder hinzugefügt) werden.Insbesondere müssen alle Server in der Meldungskette unter den Einstellungen `gateway.trusted` und `gateway.trusted_hosts` aufgeführt sein.

Die folgende Abbildung zeigt Beispiele für Kopfzeilen in einer Single-Hop-Meldungskette, in der der Proxyserver direkt mit Tableau Server kommuniziert:

![Ein Diagramm, das den Datenfluss von einem Client über einen Proxy zu Tableau veranschaulicht.](/tableau/current/de-de/server/de-de/Img/everybody_client_access_config.png)

Die folgende Abbildung zeigt Beispiele für Kopfzeilen in einer Multi-Hop-Meldungskette, in der die Meldung zunächst über zwei Proxyserver weitergeleitet wird, bevor die Verbindung mit Tableau Server hergestellt wird:

![Ein Diagramm mit den Kopfzeilen, die von einem Client über zwei Proxys an den Server übergeben werden.](/tableau/current/de-de/server/de-de/Img/proxy_reverse_headers.png)

Die folgende Tabelle erläutert, wozu diese Kopfzeilen dienen und wie sie mit den Konfigurationseinstellungen in Tableau Server zusammenhängen:

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><tbody><tr><td style="font-weight: bold;">Kopfzeilen</td><td><b>Beschreibung</b></td><td><b>Zugehörige Tableau Server-Einstellungen</b></td></tr><tr><td><code>REMOTE_ADDR</code> und <code>X-FORWARDED-FOR</code> (<code>XFF</code>)</td><td>Anhand dieser Kopfzeilen ermittelt Tableau Server die IP-Adresse des Anforderungsursprungs.Die Kopfzeile <code>X-FORWARDED-FOR</code> muss die IP-Adresskette in der Reihenfolge an Tableau Server weitergeben, in der die Verbindungen hergestellt wurden.</td><td>Die IP-Adresse, die Sie unter <code>gateway.trusted</code> festgelegt haben, muss mit der IP-Adresse in der Kopfzeile <code>REMOTE_ADDR</code> übereinstimmen. Wenn Sie unter <code>gateway.trusted</code> mehrere IP-Adressen festgelegt haben, muss eine dieser IP-Adressen mit der IP-Adresse in der Kopfzeile <code>REMOTE_ADDR</code> übereinstimmen.</td></tr><tr><td><code>HOST</code> und <code>X-FORWARDED&nbsp;HOST</code> (<code>XFH</code>)</td><td>Mit diesen Kopfzeilen werden absolute Links zu Tableau Server erzeugt, wenn das Programm dem Client antwortet.Die Kopfzeile <code>X-FORWARDED-HOST</code> muss die Hostnamen in der Reihenfolge an Tableau Server weitergeben, in der die Verbindungen hergestellt wurden.</td><td>Die Hostnamen in <code>X-FORWARDED-HOST</code> müssen unter den Hostnamen aufgeführt sein, die Sie unter <code>gateway.trusted_hosts</code> festgelegt haben.</td></tr><tr><td><code>X-FORWARDED-PROTO</code> (<code>XFP</code>)</td><td>Diese Kopfzeile ist erforderlich, wenn SSL für Datenverkehr vom Client zum Proxy aktiviert ist, aber nicht für den Datenverkehr vom Proxy zu Tableau Server.<p>Die <code> X-FORWARDED-PROTO</code>-Header sind für Szenarien wichtig, in denen HTTP oder HTTPS nicht parallel mit jedem Hop der Nachrichtenroute verwaltet wird.Wenn beispielsweise für den Reverse-Proxy für ausgehende Anforderungen SSL erforderlich, der Datenverkehr zwischen dem Reverse-Proxy und Tableau Server jedoch nicht für die Verwendung von SSL konfiguriert ist, sind <code>X-FORWARDED-PROTO</code>-Header erforderlich.Einige Proxylösungen fügen automatisch <code>X-FORWARDED-PROTO</code>-Header hinzu, andere wiederum nicht.Schließlich müssen Sie in Abhängigkeit Ihrer Proxylösung möglicherweise den Port für die Weiterleitung konfigurieren, um die Anforderung von Port 443 in Port 80 zu übersetzen.</p><p>Zugehöriger KB-Artikel: <a href="https://help.salesforce.com/s/articleView?id=001474173&amp;type=1" target="_blank">"Anmeldung nicht möglich" und "Ungültiger Benutzername oder Passwort" Fehler bei SAML nach dem Upgrade</a>.</p></td><td><p>Die Portkonfiguration auf dem Reverse-Proxy (eingehende Verbindungen vom Client und ausgehende Verbindungen zu Tableau Server) muss im Parameter <code>gateway.public.port</code> festgelegt werden, der dem Port entspricht, über den Clients die Verbindung zum Proxy herstellen.</p><p>Wenn der Proxyserver SSL zur Kommunikation mit Tableau Server verwendet, muss SSL für Tableau Server konfiguriert und aktiviert sein.</p></td></tr></tbody></table>

## Validieren der Konfiguration von Reverse-Proxyservern und Lastenausgleichsmodulen

Wenn Sie die Konfiguration der Verbindung zwischen dem Gateway und Tableau Server validieren möchten, veröffentlichen Sie Arbeitsmappen und Datenquellen mithilfe der Webdokumenterstellung von Tableau Server oder mithilfe von Tableau Desktop.Wenn Sie über das Internet mit einem Webbrowser eine Verbindung mit Tableau Server herstellen, stellen Sie sicher, dass Sie einen [empfohlenen Browser](https://www.tableau.com/de-de/products/techspecs#server) verwenden.Veröffentlichen und zeigen Sie Arbeitsmappen an, für die vorhandene Datenquellen sowie eine von Ihnen veröffentlichte Datenquelle verwendet werden.Verwenden Sie die folgenden Links, um sich mit dem Herstellen einer Verbindung mit Tableau Server als Endbenutzer vertraut zu machen.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 65%;"><col style="width: 35%;"></colgroup><tbody><tr><th>Aufgabe</th><th>Dokumentation</th></tr><tr><td>Übersicht über die Webdokumenterstellung.</td><td><a href="https://help.tableau.com/current/pro/desktop/de-de/web_author_home.htm" target="_blank">Verwenden von Tableau im Web</a></td></tr><tr><td>Melden Sie sich bei Tableau Server über <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> oder einen Webbrowser an.</td><td><a href="https://help.tableau.com/current/pro/online/windows/de-de/sign_in_server.htm" target="_blank">Anmelden bei Tableau Server oder Tableau Online</a></td></tr><tr><td>Veröffentlichen Sie eine Arbeitsmappe in Tableau Server.</td><td><a href="https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_howto.htm" target="_blank">Veröffentlichen einer Arbeitsmappe</a></td></tr><tr><td>Veröffentlichen Sie eine Datenquelle.</td><td><a href="https://help.tableau.com/current/pro/desktop/de-de/publish_datasources.htm" target="_blank">Veröffentlichen einer Datenquelle</a></td></tr><tr><td>Arbeitsmappe über Tableau Server öffnen</td><td><a href="https://help.tableau.com/current/pro/desktop/de-de/environ_workbooksandsheets_workbooks.htm#open-from-server" target="_blank">Öffnen von Arbeitsmappen auf dem Server</a></td></tr><tr><td>Abmelden beim Server (über Desktop)</td><td><a href="https://help.tableau.com/current/pro/online/windows/de-de/sign_in_server.htm" target="_blank">Anmelden bei Tableau Server oder Tableau Online</a></td></tr><tr><td>Laden Sie die Arbeitsmappe von einem Webbrowser herunter.</td><td><a href="https://help.tableau.com/current/pro/desktop/de-de/export.htm" target="_blank">Herunterladen von Arbeitsmappen</a></td></tr><tr><td>Funktionsfähigkeit von tabcmd (über einen Nicht-Server-Client) überprüfen</td><td><a href="https://help.tableau.com/current/server/de-de/tabcmd.htm">tabcmd</a></td></tr></tbody></table>

## Ähnliche Themen

- [Anforderungen für den Internetzugriff für Tableau Desktop](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_proxy.htm)
- [Hinzufügen eines Lastenausgleichs](https://help.tableau.com/current/server/de-de/distrib_lb.htm)