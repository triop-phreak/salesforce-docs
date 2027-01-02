---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 617465f1bd12cc7bf716d8248227b48c3a98355e4e9623500c0750926646bfc6
title: Comunicazione e dati sicuri per Tableau Mobile
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/mobile/mobile-admin/admin_mobile_secure_communication.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/it-it/admin_mobile_secure_communication.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70c6666d9c3d44fe9b498bd8247850251f201af073e498769c712a45cd3a6d1f
description: Prima di implementare Tableau Mobile, assicurati che i tuoi dati riservati saranno protetti
---
[Passa al contenuto principale](#main-content)

# Comunicazione e dati sicuri per Tableau Mobile

Prima di implementare Tableau Mobile, assicurati che i tuoi dati riservati saranno protetti.

## Configurare i criteri di sicurezza dell’app Tableau Mobile

A partire da dicembre 2022, puoi modificare i criteri di sicurezza di Tableau Cloud per Tableau Mobile. Questi criteri ti aiutano a proteggere i tuoi dati controllando se i dispositivi mobili sono compromessi e limitando determinate interazioni con l’app. Per maggiori informazioni, consulta [Impostazioni di sicurezza di Tableau Mobile](https://help.tableau.com/current/online/it-it/mobile_security_settings-admin.htm) nella Guida di Tableau Cloud.

I criteri si applicano solo alla versione standard di Tableau Mobile, non alle versioni MAM dell’app. Se hai distribuito un’app MAM, utilizza i [parametri appconfig](https://help.tableau.com/current/mobile/mobile-admin/it-it/admin_mobile_ace.htm) specifici di Tableau Mobile, oltre alle impostazioni del tuo sistema MAM, per proteggere l’app.

## Crittografare la comunicazione con SSL

Come primo passo, configura Tableau Server per utilizzare Secure Sockets Layer e un certificato SSL considerati attendibili dai dispositivi mobili. Per i dettagli, consulta [Configurare SSL esterna](https://help.tableau.com/current/server/it-it/ssl_config.htm) nella Guida di Tableau Server.

I certificati rilasciati da importanti autorità di terze parti come VeriSign e GlobalSign sono sicuri e considerati affidabili dai dispositivi mobili. Puoi anche decidere di utilizzare un certificato rilasciato dall’autorità interna di certificazione aziendale della tua organizzazione. Per stabilire la relazione di trust tra l’uno o l’altro tipo di certificato e i dispositivi mobili della tua azienda, [vedi queste opzioni nella Knowledge Base di Tableau](https://kb.tableau.com/articles/howto/connecting-tableau-mobile-to-tableau-server-using-ssl?lang=it-it).

## Crittografia dei dati su dispositivi mobili

Dopo aver crittografato la comunicazione tra Tableau Mobile e Tableau Server, non è necessario eseguire ulteriori passaggi per crittografare i dati di Tableau sui dispositivi mobili. A partire dalla versione 2022.425.6173, Tableau Mobile crittografa automaticamente i token di autenticazione, le informazioni su sito e server e i dati e i metadati archiviati per i contenuti offline. Ciò significa che anche se un dispositivo viene rubato, gli utenti non autorizzati non saranno in grado di accedere ai dati sensibili.

Tableau Mobile non crittografa i dati in cui non vengono archiviate informazioni sensibili, come le impostazioni dell’utente, i GUID di monitoraggio e i dati di analisi e arresti anomali. Inoltre, non crittografa i dati archiviati temporaneamente sul dispositivo durante il processo di condivisione del contenuto, poiché tali dati vengono rimossi non appena il processo di condivisione è completo.

## Connetti gli utenti mobili a Tableau Server tramite il tuo firewall

Il metodo consigliato per proteggere l’accesso alla rete dipende dall’utilizzo della gestione delle applicazioni mobili (MAM) o della gestione del dispositivo mobile (MDM).

- Se utilizzi MAM, configura un tunnel sicuro.
- Se utilizzi MDM, configura una connessione VPN per applicazione.
- Se non gestisci dispositivi, utilizza la connessione VPN standard o un server proxy inverso.

### Effettuare il collegamento utilizzando un tunnel sicuro

Con le app specifiche per iOS, Tableau Mobile per BlackBerry e Tableau Mobile per Workspace ONE, gli utenti possono connettersi a Tableau Server semplicemente accedendo all’app per dispositivi mobili. Per configurare il tunnel sicuro necessario, consulta queste risorse dal fornitore MAM:

- [Enable Secure Connect Plus](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/network-connections/setting-up-enterprise-connectivity/mca1418926684379) nella Guida di BlackBerry Dynamics.
- [Introduction to VMware Tunnel](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Tunnel_Linux/GUID-AWT-TUNNEL-INTRODUCTION.html) nella Guida di Workspace ONE.

### Connessione tramite una rete privata virtuale

Con dispositivi mobili, puoi utilizzare una rete VPN come soluzione autonoma o integrata in uno strumento MDM come Workspace ONE, MobileIron, XenMobile o Intune. Questi strumenti MDM consentono di creare profili VPN multipli con regole del traffico uniche che possono essere applicate a diversi tipi di dispositivi e anche a singole applicazioni. La VPN per applicazioni ti offre la massima sicurezza.

Le seguenti risorse dei fornitori MDM ti consentono di configurare le opzioni VPN globali e per app:

- Guida di Workspace ONE per [iOS](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/2203/iOS_Platform/GUID-iOSProfileOverview.html#virtual-private-network-vpn-profile-for-ios) e [Android](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Android\(Legacy\)_Platform/GUID-AWT-ANDROIDPROFILEVPN.html)
- [Guida di MobileIron](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/Configurations.htm) (consulta anche [VPN per app](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/Per-App_VPN_Configuration.htm))
- [Guida di Citrix Endpoint Management](https://docs.citrix.com/en-us/xenmobile/xenmobile-service/policies/vpn-policy.html) (precedentemente XenMobile)
- [Guida di Microsoft Intune](https://docs.microsoft.com/en-us/intune/vpn-settings-configure)

### Effettuare una connessione utilizzando un server proxy inverso

Un server proxy inverso gestisce tutto il traffico proveniente da Internet verso Tableau Server. In combinazione con SSL, un proxy inverso esegue l’autenticazione del traffico nascondendo l’indirizzo IP del server ai client. Per la procedura di installazione dettagliata, consulta la Guida di Tableau Server per [Windows](https://help.tableau.com/current/server/it-it/proxy.htm#reverse-proxy-server) o [Linux](https://help.tableau.com/current/server-linux/it-it/proxy.htm#reverse-proxy-server) e presta particolare attenzione ai dati necessari per i client mobili.

![Diagramma che illustra la connessione di un dispositivo mobile a un’origine dati tramite un firewall, un proxy inverso e Tableau Server.](/tableau/current/it-it/mobile/mobile-admin/it-it/Img/mobile_security.png)