---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a506429d049703a623fd41a0948268fefdde5a390669bce12d4112a24a5c7259
title: Referens för Helm-diagram
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server-helm-ref.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server-helm-ref.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c40d6f2463107c7504703429d3184fc2236c8aba40b46960359cbd23a7917083
description: "Viktigt: Den här dokumentationen förutsätter kunskap om Helm och Helm-diagram och tillhandahåller inte detaljerade, normativa exempel"
---
[Hoppa till huvudinnehåll](#main-content)

# Helm-diagram för Tableau Server – referens

**Viktigt**: Den här dokumentationen förutsätter kunskap om Helm och Helm-diagram och tillhandahåller inte detaljerade, normativa exempel. Den är utformad för kunder som är bekanta med både Tableau Server, Helm och Helm-diagram.

## Introduktion

Det här avsnittet innehåller referensinformation för att driftsätta Tableau Server på Kubernetes med hjälp av ett Helm-diagram.

### Matris för värdeegenskaper

I tabellen nedan visas alla egenskaper från `values.yaml`.

- **Värde**: prickad nyckelsökväg
- **Valfritt**: om egenskapen kan utelämnas för diagramåtergivning
- **Förväntat värde**: giltig typ eller tillåtna värden
- Intervall: numeriskt eller semantiskt intervall, i tillämpliga fall

| Värde | Standard | Beskrivning | Valfritt | Förväntat värde | Intervall |
| --- | --- | --- | --- | --- | --- |
| deploymentMode | single | Väljare för driftsättningsmönster | sant | `single` eller `multinode` | Ej tillämpligt |
| image.repository | "" | Tableaus bildlagringsplats | falskt | Lagringsplatssträng för behållaravbildning | Icke-tom sträng |
| image.tag | "" | Tableau-bildtagg | falskt | Sträng för bildtagg | Icke-tom sträng |
| image.pullPolicy | IfNotPresent | Princip för avbildningshämtning | sant | `Always,IfNotPresent,Never` | Ej tillämpligt |
| image.pullSecrets | \[\] | Hemlighetsreferenser för avbildningshämtning | sant | Strängmatris med hemlighetsnamn | Ej tillämpligt |
| serviceAccount.create | sant | Skapa dedikerat ServiceAccount | sant | booleskt | Ej tillämpligt |
| serviceAccount.name | "" | Åsidosättning av ServiceAccount-namn | sant | sträng | DNS-etikett |
| serviceAccount.annotations | {} | ServiceAccount-kommentarer | sant | map\[string\]string | Ej tillämpligt |
| securityContext.runAsUser | 999 | Behållar-UID | sant | heltal | \>= 0 |
| securityContext.runAsGroup | 998 | Behållar-GID | sant | heltal | \>= 0 |
| podSecurityContext.runAsUser | 999 | UID på datacenternivå | sant | heltal | \>= 0 |
| podSecurityContext.runAsGroup | 998 | GID på datacenternivå | sant | heltal | \>= 0 |
| podSecurityContext.fsGroup | 998 | FS-grupp för delad volym | sant | heltal | \>= 0 |
| podSecurityContext.fsGroupChangePolicy | OnRootMismatch | Ägarpolicy för FS-grupp | sant | `OnRootMismatch` eller `Always` | Ej tillämpligt |
| primary.replicaCount | 1 | Primära StatefulSet-kopior | sant | heltal | \>= 1 |
| primary.hostname | primary | Tips för primärt värdnamn | sant | sträng | icke-tom |
| primary.resources.limits.cpu | "16" | Primär processorgräns | sant | Mängd Kubernetes-processorer | \> 0 |
| primary.resources.limits.memory | "64Gi" | Primär minnesgräns | sant | Antal Kubernetes-minnen | \> 0 |
| primary.resources.requests.cpu | "8" | Primär processorbegäran | sant | Mängd Kubernetes-processorer | \> 0 |
| primary.resources.requests.memory | "32Gi" | Begäran om primärt minne | sant | Antal Kubernetes-minnen | \> 0 |
| primary.nodeSelector | {} | Primär nodväljare | sant | map\[string\]string | Ej tillämpligt |
| primary.tolerations | \[\] | Primära toleranser | sant | matris med toleransobjekt | Ej tillämpligt |
| primary.affinity | {} | Primära tillhörighetsregler | sant | tillhörighetsobjekt | Ej tillämpligt |
| worker.replicaCount | 1 | StatefulSet-kopior för system | sant | heltal | \>= 0 |
| worker.hostname | system | Tips för systemvärdnamn | sant | sträng | icke-tom |
| worker.resources.limits.cpu | "16" | Processorgräns för system | sant | Mängd Kubernetes-processorer | \> 0 |
| worker.resources.limits.memory | "64Gi" | Minnesgräns för system | sant | Antal Kubernetes-minnen | \> 0 |
| worker.resources.requests.cpu | "8" | Processorbegäran för system | sant | Mängd Kubernetes-processorer | \> 0 |
| worker.resources.requests.memory | "32Gi" | Begäran om systemminne | sant | Antal Kubernetes-minnen | \> 0 |
| worker.nodeSelector | {} | Väljare för systemnod | sant | map\[string\]string | Ej tillämpligt |
| worker.tolerations | \[\] | Systemtoleranser | sant | matris med toleransobjekt | Ej tillämpligt |
| worker.affinity | {} | Tillhörighetsregler för system | sant | tillhörighetsobjekt | Ej tillämpligt |
| worker.healthChecks.enabled | falskt | Aktivera systemavsökningar | sant | booleskt | Ej tillämpligt |
| env.ACCEPTEULA | "1" | Godkänn Tableaus slutanvändaravtal | sant | ”`1`” eller ”`0`” | Ej tillämpligt |
| env.LICENSE\_KEY | "" | Licensnyckel via env | sant | sträng | Icke-tom om den används |
| env.TABLEAU\_HOSTNAME | "" | Explicit Tableau-värdnamn | sant | sträng | DNS-namn/FQDN |
| env.TSM\_ONLY | "0" | Kör endast TSM-läge | sant | ”`1`” eller ”`0`” | Ej tillämpligt |
| env.TSM\_REMOTE\_UID | "" | UID för TSM-fjärranslutning | sant | numerisk sträng | \>= 0 |
| env.TSM\_REMOTE\_USERNAME | "" | Användarnamn för TSM-fjärranslutning | sant | sträng | Ej tillämpligt |
| env.TSM\_REMOTE\_PASSWORD | "" | Lösenord för TSM-fjärranslutning via env | sant | sträng | Icke-tom om den används |
| env.TABLEAU\_USERNAME | "" | Användarnamn för Tableau-administratör via env | sant | sträng | Icke-tom om den används |
| env.TABLEAU\_PASSWORD | "" | Lösenord för Tableau-administratör via env | sant | sträng | Icke-tom om den används |
| env.ALWAYS\_WRITE\_BOOTSTRAP\_FILE | "0" | Skriv startfil från primär | sant | ”`1`” eller ”`0`” | Ej tillämpligt |
| env.BOOTSTRAP\_INSTALL | "0" | Installationsläge för systemstart | sant | ”`1`” eller ”`0`” | Ej tillämpligt |
| env.WAIT\_FOR\_BOOTSTRAP\_FILE | "0" | Installationsläge för systemstart | sant | ”`1`” eller ”`0`” | Ej tillämpligt |
| env.HTTP\_PROXY | "" | Vänta på startfil | sant | URL-sträng | Ej tillämpligt |
| env.HTTPS\_PROXY | "" | URL för HTTPS-proxy | sant | URL-sträng | Ej tillämpligt |
| env.NO\_PROXY | "" | URL för HTTPS-proxy | sant | kommaavgränsade värdar/CIDR | Ej tillämpligt |
| env.PORT\_RANGE\_MIN | 8600 | minNo-proxy-lista för dynamisk portintervall | sant | numerisk sträng | 1-65535 |
| env.PORT\_RANGE\_MAX | 9000 | Maximalt dynamiskt portintervall | sant | numerisk sträng | 1-65535; >= min |
| env.COORDINATION\_SERVICE\_CLIENT\_PORT | "" | Åsidosättning av ZK-klientport | sant | numerisk sträng | 1-65535 |
| env.COORDINATION\_SERVICE\_PEER\_PORT | "" | Åsidosättning av ZK-peerport | sant | numerisk sträng | 1-65535 |
| env.LICENSE\_SERVICE\_VENDOR\_DAEMON\_PORT | "" | Åsidosättning av ZK-ledarport | sant | numerisk sträng | 1-65535 |
| env.COORDINATION\_SERVICE\_LEADER\_PORT | "" | Åsidosättning av licensdaemonport | sant | numerisk sträng | 1-65535 |
| env.AGENT\_FILE\_TRANSFER\_PORT | "" | Åsidosättning av port för agentfilöverföring | sant | numerisk sträng | 1-65535 |
| env.CONTROLLER\_PORT | "" | Åsidosättning av styrenhetsport | sant | numerisk sträng | 1-65535 |
| persistence.enabled | sant | Aktivera data-PVC:er | sant | booleskt | Ej tillämpligt |
| persistence.storageClass | "" | Lagringsklass för data-PVC | sant | sträng | befintlig StorageClass |
| persistence.accessMode | ReadWriteOnce | Åtkomstläge för data-PVC | sant | `ReadWriteOnce,ReadOnlyMany,ReadWriteMany` | Ej tillämpligt |
| persistence.size | 100Gi | Storlek för data-PVC | sant | Kubernetes-antal | \> 0 |
| persistence.bootstrap.enabled | sant | Aktivera start-PVC (flera noder) | sant | booleskt | Ej tillämpligt |
| persistence.bootstrap.storageClass | "" | Lagringsklass för start-PVC | sant | sträng | befintlig StorageClass |
| persistence.bootstrap.accessMode | ReadWriteMany | Åtkomstläge för start-PVC | sant | vanligtvis `ReadWriteMany` | Ej tillämpligt |
| persistence.bootstrap.size | 1Gi | Storlek för start-PVC | sant | Kubernetes-antal | \> 0 |
| persistence.bootstrap.createPV | falskt | Låt diagrammet skapa statisk PV | sant | booleskt | Ej tillämpligt |
| persistence.bootstrap.volumeName | "" | Explicit namnbindning för start-PV | sant | sträng | namn på befintlig PV |
| persistence.bootstrap.pv.name | "" | PV-namn när `createPV=true` | sant | sträng | DNS-1123 |
| persistence.bootstrap.pv.capacity | 1Gi | PV-kapacitet | sant | Kubernetes-antal | \> 0 |
| persistence.bootstrap.pv.reclaimPolicy | Behåll | Principer för PV-återvinning | sant | `Retain,Delete,Recycle` | Ej tillämpligt |
| persistence.bootstrap.pv.volumeMode | Filsystem | Volymläge för PV | sant | `Filesystem` eller `Block` | Ej tillämpligt |
| persistence.bootstrap.pv.csi.driver | efs.csi.aws.com | CSI-drivrutin för start-PV | sant | CSI-drivrutinens namn | Ej tillämpligt |
| persistence.bootstrap.pv.csi.volumeHandle | "" | EFS/FileSystem-hantering | sant | leverantörsspecifikt ID | icke-tom om `createPV=true` |
| persistence.bootstrap.pv.csi.volumeAttributes | {} | Karta över CSI-volymattribut | sant | map\[string\]string | Ej tillämpligt |
| persistence.bootstrap.permissionsFix.enabled | falskt | Aktivera startbehörighet init | sant | booleskt | Ej tillämpligt |
| persistence.bootstrap.permissionsFix.image | busybox:1.36 | Bild med behörighetskorrigering | sant | giltig bildreferens | Ej tillämpligt |
| persistence.bootstrap.permissionsFix.runAsUser | 0 | UID för behörighetskorrigering init | sant | heltal | \>= 0 |
| persistence.bootstrap.permissionsFix.fsOwner | 999 | chown-UID för startkatalog | sant | heltal | \>= 0 |
| persistence.bootstrap.permissionsFix.fsGroup | 998 | chown-GID för startkatalog | sant | heltal | \>= 0 |
| persistence.bootstrap.permissionsFix.dirMode | "2775" | chmod-läge för startkatalog | sant | oktalt strängläge | 0000-7777 |
| config.configJson | JSON-block | `config.json`\-innehåll från Tableau | sant | giltig JSON-sträng | Ej tillämpligt |
| config.regInfoJson | JSON-block | JSON för Tableau-registrering | sant | giltig JSON-sträng | Ej tillämpligt |
| config.tabsvcYml | YAML-block | `tabsvc.yml` \-innehåll från Tableau | sant | giltig YAML-sträng | Ej tillämpligt |
|   |   | Licensnyckel via diagramhemlighet | sant | sträng | Icke-tom om den används |
| secrets.tsmRemotePassword | "" | Lösenord för TSM-fjärranslutning via hemlighet | sant | sträng | Icke-tom om den används |
| secrets.tableauUsername | "" | Användarnamn för Tableau-administratör via hemlighet | sant | sträng | Icke-tom om den används |
| secrets.tableauPassword | "" | Lösenord för Tableau-administratör via hemlighet | sant | sträng | Icke-tom om den används |
| service.primary.type | ClusterIP | Primär tjänstetyp | sant | `ClusterIP,NodePort,LoadBalancer` | Ej tillämpligt |
| service.primary.ports.http | 80 | Primär HTTP-port | sant | heltal | 1-65535 |
| service.primary.ports.gateway | 8080 | Primär gatewayport | sant | heltal | 1-65535 |
| service.primary.ports.ssl | 8443 | Primär SSL-port | sant | heltal | 1-65535 |
| service.primary.ports.tsm | 8850 | Primär TSM-port | sant | heltal | 1-65535 |
| service.primary.ports.dynamic.start | 8600 | Dynamisk portstart | sant | heltal | 1-65535 |
| service.primary.ports.dynamic.end | 9000 | Dynamiskt portslut | sant | heltal | 1-65535; >= stjärna |
| service.primary.annotations | {} | Primära tjänstkommentarer | sant | map\[string\]string | Ej tillämpligt |
| service.worker.ports.http | ClusterIP | Typ av systemtjänst | sant | `ClusterIP,NodePort,LoadBalancer` | Ej tillämpligt |
| service.worker.ports.http | 80 | HTTP-port för system | sant | heltal | 1-65535 |
| service.worker.ports.gateway | 8080 | Port för systemgateway | sant | heltal | 1-65535 |
| service.worker.ports.ssl | 8443 | SSL-port för system | sant | heltal | 1-65535 |
| service.worker.ports.tsm | 8850 | TSM-port för system | sant | heltal | 1-65535 |
| service.worker.ports.dynamic.start | 8600 | Dynamisk systemstart | sant | heltal | 1-65535 |
| service.worker.ports.dynamic.end | 9000 | Dynamiskt systemslut | sant | heltal | 1-65535; >= start |
| service.worker.annotations | {} | Kommentarer för systemtjänst | sant | map\[string\]string | Ej tillämpligt |
| ingress.enabled | falskt | Aktivera Ingress | sant | booleskt | Ej tillämpligt |
| ingress.className | "" | Klassnamn för Ingress | sant | sträng | befintlig klass |
| ingress.annotations | {} | Ingress-kommentarer | sant | map\[string\]string | Ej tillämpligt |
| ingress.hosts | \[{host: tableau.example.com, paths:\[...\]}\] | Konfiguration för Ingress-värd/sökväg | sant | matris med värd-/sökvägsobjekt | Ej tillämpligt |
| ingress.tls | \[\] | TLS-poster för Ingress | sant | matris med TLS-objekt | Ej tillämpligt |
| healthChecks.startup.enabled | sant | Aktivera startavsökning | sant | booleskt | Ej tillämpligt |
| healthChecks.startup.initialDelaySeconds | 300 | Fördröjning av startavsökning | sant | heltal | \>= 0 |
| healthChecks.startup.periodSeconds | 15 | Period för startavsökning | sant | heltal | \>= 1 |
| healthChecks.startup.timeoutSeconds | 30 | Tidsgräns för startavsökning | sant | heltal | \>= 1 |
| healthChecks.startup.failureThreshold | 200 | Tröskelvärde för startfel | sant | heltal | \>= 1 |
| healthChecks.liveness.enabled | sant | Aktivera livaktighetsavsökning | sant | booleskt | Ej tillämpligt |
| healthChecks.liveness.initialDelaySeconds | 300 | Fördröjning av livaktighetsavsökning | sant | heltal | \>= 0 |
| healthChecks.liveness.periodSeconds | 30 | Period för livaktighetsavsökning | sant | heltal | \>= 1 |
| healthChecks.liveness.timeoutSeconds | 10 | Tidsgräns för livaktighetsavsökning | sant | heltal | \>= 1 |
| healthChecks.liveness.successThreshold | 1 | Tröskelvärde för lyckad livaktighet | sant | heltal | \>= 1 |
| healthChecks.liveness.failureThreshold | 3 | Tröskelvärde för misslyckad livaktighet | sant | heltal | \>= 1 |
| healthChecks.readiness.enabled | sant | Aktivera beredskapsavsökning | sant | booleskt | Ej tillämpligt |
| healthChecks.readiness.initialDelaySeconds | 300 | Fördröjning av beredskapsavsökning | sant | heltal | \>= 0 |
| healthChecks.readiness.periodSeconds | 10 | Period för beredskapsavsökning | sant | heltal | \>= 1 |
| healthChecks.readiness.timeoutSeconds | 5 | Tidsgräns för beredskapsavsökning | sant | heltal | \>= 1 |
| healthChecks.readiness.successThreshold | 1 | Tröskelvärde för lyckad beredskap | sant | heltal | \>= 1 |
| healthChecks.readiness.failureThreshold | 3 | Tröskelvärde för misslyckad beredskap | sant | heltal | \>= 1 |
| podDisruptionBudget.enabled | falskt | Aktivera PodDisruptionBudget | sant | booleskt | Ej tillämpligt |
| podDisruptionBudget.minAvailable | 1 | Minsta tillgängliga datacenter | sant | heltals eller procentsträng | \>= 0 |
| etiketter | {} | Extra vanliga etiketter | sant | map\[string\]string | Ej tillämpligt |
| kommentarer | {} | Extra vanliga kommentarer | sant | map\[string\]string | Ej tillämpligt |
| podLabels | {} | Extra datacenteretiketter | sant | map\[string\]string | Ej tillämpligt |
| podAnnotations | {} | Extra datacenterkommentarer | sant | map\[string\]string | Ej tillämpligt |
| hooks.autoApplyWorkerTopology.enabled | falskt | Aktivera topologihook efter installation/uppgradering | sant | booleskt | Ej tillämpligt |
| hooks.autoApplyWorkerTopology.kubectlImage | bitnami/kubectl:latest | kubectl-avbildning för hook-jobb | sant | giltig bildreferens | Ej tillämpligt |
| hooks.autoApplyWorkerTopology.timeoutSeconds | 3600 | Tidsgräns för hook medan du väntar på systemet | sant heltal >= 60 | heltal >= 60 | \>= 60 |

## Ytterligare resurser

- [Helm-diagram för Tableau Server – översikt](https://help.tableau.com/current/server-linux/sv-se/server-in-container_helm-chart.htm)
- [Helm-diagram för Tableau Server – förutsättningar](https://help.tableau.com/current/server-linux/sv-se/server-helm-prerequisites.htm)
- [Helm-diagram för Tableau Server – driftsättning](https://help.tableau.com/current/server-linux/sv-se/server-helm-deploy.htm)
- [Helm-diagram för Tableau Server – exempel](https://help.tableau.com/current/server-linux/sv-se/server-helm-examples.htm)
- [Helm-diagram för Tableau Server – felsökning](https://help.tableau.com/current/server-linux/sv-se/server-helm-troubleshooting.htm)
- [Tableau Server-dokumentation](https://help.tableau.com/current/server-linux/sv-se/)