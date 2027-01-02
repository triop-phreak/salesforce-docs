---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd89036a40da084c4d7a89c0b68d86aa809cc92c9b5cbc505d9b64a9773850de
title: Konfigurieren von Proxys und Lastenausgleichsmodulen für Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/proxy.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5eadd15c7f03840806ff8efcbf95ec10cbf782b4a919bc52c982481a6f2fbcbf
description: Configure forward proxies, reverse proxies, and load balancers for Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Proxys und Lastenausgleichsmodulen für Tableau Server

In den meisten Unternehmen muss Tableau Server auf das Internet zugreifen können.Tableau Server wurde für den Betrieb in einem geschützten internen Netzwerk entwickelt.Richten Sie Tableau Server nicht direkt online oder in einer DMZ ein.Stattdessen sollte die gesamte Kommunikation zwischen Ihrem Netzwerk und dem Internet über Proxyserver übermittelt werden.Forward-Proxyserver vermitteln den Datenverkehr im Netzwerk mit Zielen im Internet.Reverse-Proxyserver und Lastenausgleichsmodule leiten den Datenverkehr aus dem Internet an Ziele innerhalb des Netzwerks.

## Zielgruppe dieses Artikels

Dieser Artikel richtet sich an IT-Experten, die mit allgemeinen Netzwerk-, Lastenausgleichs- und Gateway-Proxy-Lösungen vertraut sind.In diesem Artikel wird beschrieben, wie und wann Tableau Internetzugriff benötigt. Sie erfahren außerdem, wie Sie Ihr Netzwerk und Tableau konfigurieren müssen, damit Proxyserver und Lastenausgleichsmodule für den Zugang zum und vom Internet verwendet werden können.Es stehen zahlreiche Lösungen von Drittanbietern zur Auswahl; dieser Artikel ist daher zwangsläufig eher allgemein gehalten.

Lesen Sie vor dem Konfigurieren eines Proxyservers [Kommunizieren mit dem Internet](https://help.tableau.com/current/server-linux/de-de/plan_network.htm).

## Konfigurieren eines Forward-Proxyservers

Damit die Datenübertragung von Tableau Server an das Internet möglich wird, stellen Sie Tableau Server hinter einem Forward-Proxyserver bereit.Wenn Tableau Server auf das Internet zugreifen muss, wird diese Anforderung nicht direkt an das Internet gesendet.Stattdessen gelangt die Anforderung an den Forward-Proxy, der diese Anforderung wiederum weiterleitet.Forward-Proxys unterstützen Administratoren beim Verwalten des Datenverkehrs in Richtung Internet für Aufgaben wie Lastenausgleich, Blockieren des Zugriffs auf Sites usw.

Wenn ein Forward-Proxy zum Einsatz kommt, müssen Sie die Tableau Server-Computer im Netzwerk so konfigurieren, dass der Datenverkehr an den Forward-Proxy gesendet wird.Tableau Server unterstützt weder Pass-through noch manuelle Proxy-Authentifizierung.

Wenn Sie die OpenID-Authentifizierung mit einer Forward-Proxy-Lösung verwenden, sind zusätzliche Konfigurationen erforderlich.Siehe [Konfigurieren von Tableau Server für OpenID Connect](https://help.tableau.com/current/server-linux/de-de/openid_auth_server_config.htm#Configur).

### Konfigurieren von Tableau Server in Linux für die Verwendung eines Forward-Proxys

Es wird empfohlen, Tableau Server im Rahmen des Installationsvorgangs für die Verwendung des Forward-Proxys zu konfigurieren.Konfigurieren Sie insbesondere Tableau Server, wenn Sie `./initialize-tsm` wie unter [Installieren und Initialisieren von TSM](https://help.tableau.com/current/server-linux/de-de/setup.htm) beschrieben ausführen.

In der folgenden Prozedur wird beschrieben, wie Sie eine Forward-Proxy-Konfigurationsdatei für Tableau Server unter Linux erstellen.

Die Konfigurationsdatei befindet sich im folgenden Verzeichnis:

`~<unprivileged_user>/.config/systemd/tableau_server.conf.d`

Tableau Server erstellt standardmäßig den nicht privilegierten Benutzer, `tableau`.Daher lautet der Standardpfad zum Konfigurationsverzeichnis:

`~tableau/.config/systemd/tableau_server.conf.d`

Der Name der Proxy-Konfigurationsdatei in diesem Thema und in der folgenden Konfigurationsdatei wird als `20-proxy.conf` bezeichnet.Sie können diese Datei gemäß Ihrer eigenen Konvention benennen, sie muss jedoch die Erweiterung .conf verwenden. systemd verarbeitet Dateien, die im Verzeichnis`tableau_server.conf.d` in der lexikalischen Reihenfolge gemäß dem Dateinamen gespeichert sind.

1. Führen Sie den Befehl `tsm stop` aus.
2. Starten Sie eine Sitzung als Benutzer ohne Zugriffsrechte.Standardmäßig ist `tableau` der Benutzer ohne Zugriffsrechte, der bei der Installation von Tableau Server erstellt wird.Führen Sie den folgenden Befehl aus:
    
    `sudo su -l tableau`
3. Erstellen oder öffnen Sie die Datei `20-proxy.conf` im Verzeichnis `tableau_server.conf.d`.Wenn Sie den Forward-Proxy während des Setups konfiguriert haben, wurde die Datei `20-proxy.conf` bereits erstellt.
    
    - Erstellen der Datei.Führen Sie den folgenden Befehl aus:
        
        `touch ~tableau/.config/systemd/tableau_server.conf.d/20-proxy.conf`
    - Öffnen Sie die Datei `20-proxy.conf` in einem Texteditor.
4. Kopieren Sie den _Inhalt der Proxy-Konfigurationsdatei_ in die Datei.Wenn Sie eine vorhandene Datei bearbeiten, sollten Sie die Konfiguration nicht löschen.Der _Inhalt der Proxy-Konfigurationsdatei_ enthält Anweisungen zum Festlegen von Forward-Proxy-Konfigurationen.Nachdem Sie die Datei bearbeitet und gespeichert haben, fahren Sie mit Schritt 5 fort.

Inhalt der Proxy-Konfigurationsdatei

```

# Always edit this file on Tableau Server as the unprivileged user. By default, tableau, is the unprivileged user created by Tableau Server during installation.
# Set environment variables http_proxy and https_proxy to point to your proxy host.
# For example, to set the proxy to example-host for ports 80 and 443, run the following commands:
#
http_proxy=http://example-host:80/
https_proxy=http://example-host:443/
#
# Take care to use 'http' when you specify the URL for the https_proxy environmental variable.  
# Do not specify the 'https' protocol for the value of  the https_proxy environmental variable.
#                   
# To bypass the proxy server, specify exceptions in the no_proxy variable. Use this variable if your proxy server does not route internal addresses. 
# You must also add exceptions to this proxy configuration to guarantee that all communications within a local Tableau Server cluster (if you have one now or will have one later) do not route to the proxy server. 
# Enter both the host name and the IP address for each computer. Additionally, include the cannonical host name (localhost) and IP address (127.0.0.1) for the local computer.
# For example, to specify exceptions for a three-node cluster:
#
no_proxy="localhost,127.0.0.1,hostname1,hostname2,hostname3,IP1,IP2,IP3"
#									
# Where "hostname1" is the actual hostname of node 1, and "IP1" is the actual IP address of node 1, etc.
```

6. Verlassen der Tableau-Shell.Führen Sie den folgenden Befehl aus:
    
    `exit`
7. Starten Sie TSM Business Services neu.Führen Sie die folgenden Skriptbefehle aus:
    
    `sudo /opt/tableau/tableau_server/packages/scripts.<version>/stop-administrative-services`
    
    `sudo /opt/tableau/tableau_server/packages/scripts.<version>/start-administrative-services`
8. Starten Sie TSM neu.
    
    `tsm restart`

## Bericht über Serverabstürze

Wenn Ihre Organisation einen Proxyserver zum Herstellen einer Verbindung mit dem Internet verwendet, müssen Sie den Bericht über Abstürze von Tableau Server für die Verwendung des Proxys konfigurieren.Auch wenn Sie Tableau Server bereits für die Verwendung eines Proxys konfiguriert haben, müssen Sie den Bericht über Serverabstürze separat konfigurieren.Informationen zum Konfigurieren des Proxys für den Server-Absturzbericht finden Sie unter [Konfigurieren von Server-Absturzberichten](https://help.tableau.com/current/server-linux/de-de/crashdata_server_config_keys.htm).

## Funktionsweise eines Reverse-Proxyservers und eines Lastenausgleichsmoduls in Tableau Server

Reverse-Proxyserver und Lastenausgleichsmodule sind Server, die Anforderungen von externen (Internet-)Clients empfangen und an Tableau Server weiterleiten.Mithilfe dieser Lösungen ist Tableau Server im Internet verfügbar, ohne dass die jeweilige IP-Adresse des Tableau Servers im Internet offengelegt werden muss.Diese Lösungen können auch als Authentifizierungs- und Pass-Through-Einrichtungen eingesetzt werden, sodass keine Daten an Orten gespeichert werden, auf die Personen außerhalb des Unternehmens zugreifen können.Diese Voraussetzung kann für Organisationen wichtig sein, die verschiedenen Datenschutzrichtlinien wie PCI, HIPAA oder SOX unterliegen.

Im folgenden Diagramm wird der Kommunikationspfad veranschaulicht, der durchlaufen wird, wenn ein Client eine Anforderung an Tableau Server richtet, der für die Zusammenarbeit mit einem Reverse-Proxyserver und/oder einem Lastenausgleichsmodul konfiguriert ist.

![Diagramm des Datenflusses zwischen einem Computer, der Cloud und einem Server.](/tableau/current/de-de/server-linux/de-de/Img/everybody_client_access_reverse_proxy.PNG)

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
- Tableau Desktop unterstützt die Authentifizierung mit einem Reverseproxy, vorausgesetzt, dass ein Authentifizierungsmodul eine Vorauthentifizierung auf dem Reverseproxy durchführt, bevor der Datenverkehr zur endgültigen Authentifizierung zu Tableau Server weitergeleitet wird.Weitere Informationen finden Sie unter [Teil 5 – Konfigurieren der Webschicht](https://help.tableau.com/current/guides/enterprise-deployment/de-de/edg_part5.htm) im _Bereitstellungshandbuch zu Tableau Server Enterprise_ und unter [Konfigurieren des Authentifizierungsmoduls mit Independent Gateway](https://help.tableau.com/current/server-linux/de-de/server_tsig_configure_auth_mod.htm).

Wenn Ihr Unternehmen die Authentifizierung über Active Directory durchführt:

- Tableau Server muss für die Verwendung von Reverse-Proxy konfiguriert werden, bevor Sie die Konfiguration von Tableau Server für Kerberos vornehmen.Weitere Informationen finden Sie unter [Konfigurieren von Kerberos](https://help.tableau.com/current/server-linux/de-de/config_kerberos.htm).

## Konfigurieren von Tableau Server für die Verwendung mit einem Reverse-Proxyserver und/oder Lastenausgleichsmodul

Vor dem Konfigurieren von Tableau Server müssen Sie die folgenden Informationen über die Proxyserverkonfiguration sammeln.Zum Konfigurieren von Tableau Server dient der Befehl `tsm configuration set`.Die erforderlichen Informationen entsprechen den Optionen, die Sie benötigen, wenn Sie `tsm` ausführen.

Der Großteil der folgenden TSM-Optionen wird auch für die Konfiguration von Tableau Server-Bereitstellungen verwendet, die hinter einem Lastausgleich arbeiten.Weitere Informationen finden Sie unter [Hinzufügen eines Lastenausgleichs](https://help.tableau.com/current/server-linux/de-de/distrib_lb.htm).

<table class="simple-table"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><thead><tr><th>Element</th><th>Beschreibung</th><th>Entspricht der Option <code>tsm configuration set</code></th></tr></thead><tbody><tr><td style="font-weight: normal;"><span style="font-weight: normal;">IP-Adresse</span> oder <code>CNAME</code></td><td><p>Für diese Option können Sie entweder eine IP-Adresse oder einen CNAME eingeben.</p><p>Die öffentliche IP-Adresse(n) des Proxyservers und Lastenausgleichsmoduls.Die IP-Adresse muss im IPv4-Format angegeben werden, beispielsweise <code>203.0.113.0</code>, und es muss sich um eine statische IP handeln.</p><p>Falls Sie keine statische IP-Adresse angeben können oder mit Cloud-Proxys oder mit externem Lastausgleich arbeiten, können Sie den DNS-Wert des CNAME (kanonischer Name) angeben, der von Clients zur Herstellung einer Verbindung mit Tableau Server verwendet wird.Dieser CNAME-Wert muss zur Kommunikation mit Tableau Server auf Ihrer Reverse-Proxy-Lösung konfiguriert werden.</p></td><td><code>gateway.trusted</code></td></tr><tr><td>Vollqualifizierter Domänenname (Fully Qualified Domain Name, FQDN)</td><td>Der FQDN, den Personen verwenden, um Tableau Server zu erreichen, beispielsweise <code>tableau.example.com</code>.Tableau Server unterstützt für diese Option keinen Kontextwechsel.Die folgende URL wird beispielsweise nicht unterstützt: <code>example.com/tableau</code>.</td><td><code>gateway.public.host</code></td></tr><tr><td>Nicht-FQDN</td><td>Alle Unterdomänennamen für den Proxyserver oder das Lastenausgleichsmodul.Im Beispiel <code>tableau.example.com</code> lautet der Unterdomänenname <code>tableau</code>.</td><td><code>gateway.trusted_hosts</code></td></tr><tr><td>Aliasse</td><td>Alle öffentlichen alternativen Namen für den Proxyserver oder das Lastenausgleichsmodul.In den meisten Fällen werden Aliasse mithilfe von CNAME-Werten zugewiesen.Zum Beispiel ein Proxyserver mit dem Namen <code>bigbox.example.com</code> und CNAME-Einträgen von <code>ftp.example.com</code> und <code>www.example.com</code></td><td><code>gateway.trusted_hosts</code></td></tr><tr><td>Ports</td><td>Portnummern für den Datenverkehr vom Client zum Reverse-Proxyserver.</td><td><p><code>gateway.public.port</code></p></td></tr></tbody></table>

Führen Sie bei Verwendung einer verteilten Installation von Tableau Server die folgenden `tsm` \-Befehle auf dem anfänglichen Knoten in Ihrem Cluster aus.

1. Legen Sie mit dem folgenden Befehl den FQDN fest, mit dem die Clients eine Verbindung zu Tableau Server über den Proxyserver und/oder das Lastenausgleichsmodul herstellen sollen, wobei `name` den FQDN bezeichnet:
    
    `tsm configuration set -k gateway.public.host -v '_name'_`
    
    Wenn Tableau Server beispielsweise durch Eingabe von `https://tableau.example.com` in den Browser erreicht wird, geben Sie folgenden Befehl ein:
    
    `tsm configuration set -k gateway.public.host -v 'tableau.example.com'`
2. Legen Sie mit dem folgenden Befehl die Adresse oder den CNAME des Proxyservers und/oder des Lastenausgleichsmoduls fest, wobei `server_address` die IPv4-Adresse bzw. den CNAME-Wert bezeichnet:
    
    `tsm configuration set -k gateway.trusted -v '_server_ip_address'_`
    
    Wenn Ihr Unternehmen mehrere Proxyserver und/oder Lastenausgleichsmodule nutzt, geben Sie mehrere IPv4-Adressen ein (jeweils durch Komma getrennt).IP-Adressbereiche werden nicht unterstützt.Zum Optimieren des Start- und Initialisierungsvorgangs für Tableau Server beschränken Sie die Anzahl der Einträge unter `gateway.trusted` auf ein Minimum.
3. Geben Sie den folgenden Befehl ein, um alternative Namen für den Proxyserver/das Lastenausgleichsmodul anzugeben, beispielsweise den zugehörigen FQDN, Nicht-FQDNs und Aliasse.Wenn mehr als ein Name vorliegt, dann trennen Sie die Namen mit einem Komma.
    
    `tsm configuration set -k gateway.trusted_hosts -v '_name1_, _name2_, _name3'_`
    
    Beispiel:
    
    `tsm configuration set -k gateway.trusted_hosts -v 'proxy1.example.com, proxy1, ftp.example.com, www.example.com'`
4. Wenn der Proxyserver per SSL mit dem Internet kommuniziert, geben Sie mit dem folgenden Befehl in Tableau an, dass der Reverse-Proxyserver den Port 443 anstelle des Ports 80 verwendet:
    
    `tsm configuration set -k gateway.public.port -v 443`
    
    **Hinweis:** Wenn der Proxyserver SSL zur Kommunikation mit Tableau Server verwendet, muss SSL für Tableau Server konfiguriert und aktiviert sein.
5. Geben Sie den folgenden Befehl ein, um die Konfigurationsänderung zu übernehmen:
    
    `tsm pending-changes apply`
    
    Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply).

## Konfigurieren des Reverse-Proxyservers oder des Lastenausgleichsmoduls für die Verwendung mit Tableau Server

Wenn ein Client über einen Reverse-Proxy oder ein Lastenausgleichsmodul auf Tableau Server zugreift, müssen bestimmte Meldungskopfzeilen beibehalten (oder hinzugefügt) werden.Insbesondere müssen alle Server in der Meldungskette unter den Einstellungen `gateway.trusted` und `gateway.trusted_hosts` aufgeführt sein.

Die folgende Abbildung zeigt Beispiele für Kopfzeilen in einer Single-Hop-Meldungskette, in der der Proxyserver direkt mit Tableau Server kommuniziert:

![Ein Diagramm, das den Datenfluss von einem Client über einen Proxy zu Tableau veranschaulicht.](/tableau/current/de-de/server-linux/de-de/Img/everybody_client_access_config.png)

Die folgende Abbildung zeigt Beispiele für Kopfzeilen in einer Multi-Hop-Meldungskette, in der die Meldung zunächst über zwei Proxyserver weitergeleitet wird, bevor die Verbindung mit Tableau Server hergestellt wird:

![Ein Diagramm mit den Kopfzeilen, die von einem Client über zwei Proxys an den Server übergeben werden.](/tableau/current/de-de/server-linux/de-de/Img/proxy_reverse_headers.png)

Die folgende Tabelle erläutert, wozu diese Kopfzeilen dienen und wie sie mit den Konfigurationseinstellungen in Tableau Server zusammenhängen:

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><tbody><tr><td style="font-weight: bold;">Kopfzeilen</td><td><b>Beschreibung</b></td><td><b>Zugehörige Tableau Server-Einstellungen</b></td></tr><tr><td><code>REMOTE_ADDR</code> und <code>X-FORWARDED-FOR</code> (<code>XFF</code>)</td><td>Anhand dieser Kopfzeilen ermittelt Tableau Server die IP-Adresse des Anforderungsursprungs.Die Kopfzeile <code>X-FORWARDED-FOR</code> muss die IP-Adresskette in der Reihenfolge an Tableau Server weitergeben, in der die Verbindungen hergestellt wurden.</td><td>Die IP-Adresse, die Sie unter <code>gateway.trusted</code> festgelegt haben, muss mit der IP-Adresse in der Kopfzeile <code>REMOTE_ADDR</code> übereinstimmen. Wenn Sie unter <code>gateway.trusted</code> mehrere IP-Adressen festgelegt haben, muss eine dieser IP-Adressen mit der IP-Adresse in der Kopfzeile <code>REMOTE_ADDR</code> übereinstimmen.</td></tr><tr><td><code>HOST</code> und <code>X-FORWARDED&nbsp;HOST</code> (<code>XFH</code>)</td><td>Mit diesen Kopfzeilen werden absolute Links zu Tableau Server erzeugt, wenn das Programm dem Client antwortet.Die Kopfzeile <code>X-FORWARDED-HOST</code> muss die Hostnamen in der Reihenfolge an Tableau Server weitergeben, in der die Verbindungen hergestellt wurden.</td><td>Die Hostnamen in <code>X-FORWARDED-HOST</code> müssen unter den Hostnamen aufgeführt sein, die Sie unter <code>gateway.trusted_hosts</code> festgelegt haben.</td></tr><tr><td><code>X-FORWARDED-PROTO</code> (<code>XFP</code>)</td><td>Diese Kopfzeile ist erforderlich, wenn SSL für Datenverkehr vom Client zum Proxy aktiviert ist, aber nicht für den Datenverkehr vom Proxy zu Tableau Server.<p>Die <code> X-FORWARDED-PROTO</code>-Header sind für Szenarien wichtig, in denen HTTP oder HTTPS nicht parallel mit jedem Hop der Nachrichtenroute verwaltet wird.Wenn beispielsweise für den Reverse-Proxy für ausgehende Anforderungen SSL erforderlich, der Datenverkehr zwischen dem Reverse-Proxy und Tableau Server jedoch nicht für die Verwendung von SSL konfiguriert ist, sind <code>X-FORWARDED-PROTO</code>-Header erforderlich.Einige Proxylösungen fügen automatisch <code>X-FORWARDED-PROTO</code>-Header hinzu, andere wiederum nicht.Schließlich müssen Sie in Abhängigkeit Ihrer Proxylösung möglicherweise den Port für die Weiterleitung konfigurieren, um die Anforderung von Port 443 in Port 80 zu übersetzen.</p><p>Zugehöriger KB-Artikel: <a href="https://help.salesforce.com/s/articleView?id=001474173&amp;type=1" target="_blank">"Anmeldung nicht möglich" und "Ungültiger Benutzername oder Passwort" Fehler bei SAML nach dem Upgrade</a>.</p></td><td><p>Die Portkonfiguration auf dem Reverse-Proxy (eingehende Verbindungen vom Client und ausgehende Verbindungen zu Tableau Server) muss im Parameter <code>gateway.public.port</code> festgelegt werden, der dem Port entspricht, über den Clients die Verbindung zum Proxy herstellen.</p><p>Wenn der Proxyserver SSL zur Kommunikation mit Tableau Server verwendet, muss SSL für Tableau Server konfiguriert und aktiviert sein.</p></td></tr></tbody></table>

## Validieren der Konfiguration von Reverse-Proxyservern und Lastenausgleichsmodulen

Wenn Sie die Konfiguration der Verbindung zwischen dem Gateway und Tableau Server validieren möchten, veröffentlichen Sie Arbeitsmappen und Datenquellen mithilfe der Webdokumenterstellung von Tableau Server oder mithilfe von Tableau Desktop.Wenn Sie über das Internet mit einem Webbrowser eine Verbindung mit Tableau Server herstellen, stellen Sie sicher, dass Sie einen [empfohlenen Browser](https://www.tableau.com/de-de/products/techspecs#server) verwenden.Veröffentlichen und zeigen Sie Arbeitsmappen an, für die vorhandene Datenquellen sowie eine von Ihnen veröffentlichte Datenquelle verwendet werden.Verwenden Sie die folgenden Links, um sich mit dem Herstellen einer Verbindung mit Tableau Server als Endbenutzer vertraut zu machen.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 65%;"><col style="width: 35%;"></colgroup><tbody><tr><th>Aufgabe</th><th>Dokumentation</th></tr><tr><td>Übersicht über die Webdokumenterstellung.</td><td><a href="https://help.tableau.com/current/pro/desktop/de-de/web_author_home.htm" target="_blank">Verwenden von Tableau im Web</a></td></tr><tr><td>Melden Sie sich bei Tableau Server über <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> oder einen Webbrowser an.</td><td><a href="https://help.tableau.com/current/pro/online/windows/de-de/sign_in_server.htm" target="_blank">Anmelden bei Tableau Server oder Tableau Online</a></td></tr><tr><td>Veröffentlichen Sie eine Arbeitsmappe in Tableau Server.</td><td><a href="https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_howto.htm" target="_blank">Veröffentlichen einer Arbeitsmappe</a></td></tr><tr><td>Veröffentlichen Sie eine Datenquelle.</td><td><a href="https://help.tableau.com/current/pro/desktop/de-de/publish_datasources.htm" target="_blank">Veröffentlichen einer Datenquelle</a></td></tr><tr><td>Arbeitsmappe über Tableau Server öffnen</td><td><a href="https://help.tableau.com/current/pro/desktop/de-de/environ_workbooksandsheets_workbooks.htm#open-from-server" target="_blank">Öffnen von Arbeitsmappen auf dem Server</a></td></tr><tr><td>Abmelden beim Server (über Desktop)</td><td><a href="https://help.tableau.com/current/pro/online/windows/de-de/sign_in_server.htm" target="_blank">Anmelden bei Tableau Server oder Tableau Online</a></td></tr><tr><td>Laden Sie die Arbeitsmappe von einem Webbrowser herunter.</td><td><a href="https://help.tableau.com/current/pro/desktop/de-de/export.htm" target="_blank">Herunterladen von Arbeitsmappen</a></td></tr><tr><td>Funktionsfähigkeit von tabcmd (über einen Nicht-Server-Client) überprüfen</td><td><a href="https://help.tableau.com/current/server/de-de/tabcmd.htm">tabcmd</a></td></tr></tbody></table>

## Ähnliche Themen

- [Anforderungen für den Internetzugriff für Tableau Desktop](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_proxy.htm)
- [Hinzufügen eines Lastenausgleichs](https://help.tableau.com/current/server-linux/de-de/distrib_lb.htm)