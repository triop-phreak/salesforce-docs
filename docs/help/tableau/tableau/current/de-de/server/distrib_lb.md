---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49242f79d95c2565f116c6de2628684d08d614aa58719eeee858c355aed901ab
title: Hinzufügen eines Lastenausgleichs
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/distrib_lb.md
canonical_url: https://help.tableau.com/current/server/de-de/distrib_lb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1791cf08724830ae7f377435613e5fb209ae9e514c948a67694c355629f1a319
description: Add a load balancer to distribute requests across multiple Tableau Server gateways.
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen eines Lastenausgleichs

Sie können die Zuverlässigkeit von Tableau Server verbessern, indem Sie Gateways auf mehreren Knoten ausführen und einen Lastenausgleich konfigurieren, um Anfragen auf die Gateways zu verteilen. Im Gegensatz zum Repositoryprozess, der aktiv oder passiv sein kann, sind alle Gatewayprozesse aktiv. Sobald ein Gateway im Cluster nicht mehr verfügbar ist, sendet der Lastenausgleich keine Anfragen mehr dorthin. Der von Ihnen festgelegte Lastenausgleichs-Algorithmus bestimmt, wie die Gateways Client-Anforderungen weiterleiten.

- **Kerberos**: Wenn Sie die Kerberos-Authentifizierung verwenden, müssen Sie Tableau Server für den Lastenausgleich konfigurieren, bevor Sie Tableau Server für Kerberos konfigurieren. Weitere Informationen finden Sie unter [Konfigurieren von Kerberos](https://help.tableau.com/current/server/de-de/config_kerberos.htm).
    
    Microsoft SSPI-Authentifizierung wird mit einem Lastenausgleichsmodul nicht unterstützt.
- **Getestete Lastenausgleichsmodule**: Tableau Server-Cluster mit mehreren Gateways wurden mit Apache- und F5-Lastenausgleichsmodulen getestet.
    
    Wenn Sie einen Apache-Lastenausgleich nutzen und benutzerdefinierte Verwaltungsansichten erstellen, müssen Sie eine direkte Verbindung zum Tableau Server-Repository herstellen. Über den Lastenausgleich kann keine Verbindung hergestellt werden.
- **Tableau Server-URL**: Falls sich das Lastenausgleichsmodul vor einem Tableau Server-Cluster befindet, verwenden Tableau Server-Benutzer die URL des Lastenausgleichsmoduls, nicht die des ursprünglichen Tableau Server-Knotens.
- **Lastenausgleich für einzelnen Endpunkt**: Sie müssen Ihre Lastenausgleichsmodule für einen einzelnen URL-Endpunkt konfigurieren. Sie können nicht verschiedene Endpunkthosts so konfigurieren, dass sie auf dieselbe Tableau Server-Bereitstellung umleiten. Die einzelne externe URL wird in `gateway.public.host` definiert, wenn Sie Tableau Server konfigurieren, wie unter [Konfigurieren von Proxys und Lastenausgleichsmodulen für Tableau Server](https://help.tableau.com/current/server/de-de/proxy.htm) beschrieben.
- **Einstellungen für einen vertrauenswürdigen Host**: Der Computer, auf dem der Lastenausgleich ausgeführt wird, muss gegenüber Tableau Server als vertrauenswürdiger Host identifiziert sein, wie unter [Konfigurieren von Proxys und Lastenausgleichsmodulen für Tableau Server](https://help.tableau.com/current/server/de-de/proxy.htm) beschrieben.

## Konfigurieren von Tableau Server für die Verwendung eines Lastenausgleichsmoduls

Die Einstellungen für die Identifikation eines Lastenausgleichsmoduls gegenüber Tableau Server sind mit den Einstellungen identisch, die zur Identifikation eines Proxyservers verwendet werden. Falls Ihr Tableau Server-Cluster einen Proxyserver und ein Lastenausgleichsmodul erfordert, müssen beide eine einzelne externe URL verwenden, die in `gateway.public.host` definiert ist. Zudem müssen alle Proxyserver und Lastenausgleichsmodule in `gateway.trusted` und `gateway.trusted_hosts` definiert sein. Siehe [Konfigurieren von Proxys und Lastenausgleichsmodulen für Tableau Server](https://help.tableau.com/current/server/de-de/proxy.htm).