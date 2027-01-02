---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e56804f913e95ada4bdfd6254dbeb8afa7d2c5c53374beac50205552a6c4d7b
title: Sicurezza nel cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_security.md
canonical_url: https://help.tableau.com/current/online/it-it/to_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9fee706723a7ba6bade07e20279fd606b35430f53061a2da5d517462a3a5115c
description: Overview of security features in Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Sicurezza nel cloud

Tableau sa che i dati sono tra gli asset più strategici e importanti di un’organizzazione. La nostra massima priorità è mantenere la sicurezza e la privacy dei dati dei nostri clienti. Le funzionalità di sicurezza di livello enterprise di Tableau gestiscono la sicurezza operativa, la sicurezza degli utenti, la sicurezza delle applicazioni, la sicurezza della rete e la sicurezza dei dati.

Per maggiori informazioni, consulta le seguenti risorse sul sito Web di Tableau ([https://www.tableau.com/it-it](https://www.tableau.com/it-it/)):

- Libro bianco [La sicurezza di Tableau Cloud nel cloud](http://www.tableau.com/it-it/learn/whitepapers/tableau-online-security-cloud).
- [Suggerimenti su Tableau Cloud: elenco di controllo per la pubblicazione di dati nel cloud](https://www.tableau.com/it-it/about/blog/2016/3/tableau-online-tips-4-things-consider-when-publishing-data-cloud-51950)

Se accedi a Tableau Cloud utilizzando le credenziali TableauID, puoi utilizzarle anche per accedere al sito Web Tableau.

## Sicurezza operativa

L’infrastruttura Tableau Cloud è ospitata in un centro dati compatibile con SAS-70 che fornisce numerosi controlli e protegge i dati dei clienti.

I dati sono di tua proprietà, anche quando memorizzati in Tableau Cloud. Solo gli utenti autorizzati hanno accesso ai dati o alle cartelle di lavoro archiviate in Tableau Cloud: i dipendenti di Tableau e gli altri clienti di Tableau non dispongono dell’accesso.

Tableau ha accesso e può monitorare le metriche relative all’utilizzo del sistema, allo stato dell’account e alle prestazioni.

## Sicurezza degli utenti

Le uniche persone che hanno accesso al tuo sito e ai tuoi contenuti sono gli utenti aggiunti esplicitamente dagli amministratori del sito o dagli amministratori cloud. Se un utente non è più autorizzato nel tuo sistema, rimuovi semplicemente l'account utente di quella persona per revocargli l'accesso a Tableau Cloud e ai contenuti archiviati lì.

Tableau Cloud applica un timeout di sessione di inattività dell’utente di 2 ore. Ciò significa che gli utenti dovranno autenticarsi nuovamente dopo non aver usato Tableau Cloud per un periodo di 2 ore. Il valore del timeout di sessione di inattività è un’impostazione di sistema che non è possibile modificare.

### Account Tableau

L’account Tableau fornisce un’autenticazione sicura e unificata per il sito Web e i servizi di Tableau.

Alcune delle funzionalità di sicurezza degli account Tableau sono:

- L’accesso utente è protetto da HTTPS.
- Gli account sono bloccati per un periodo di tempo dopo ripetuti tentativi di accesso non riusciti.
- Gli account vengono convalidati tramite l’e-mail dell’utente per dimostrare l’identità.
- Le password vengono archiviate utilizzando una protezione con crittografia. I dipendenti e i fornitori di Tableau non hanno accesso alle password in testo non crittografato.
- L'autenticazione a più fattori (MFA) può essere abilitata per gli account che utilizzano l'autenticazione Tableau.

Gli amministratori del sito Tableau Cloud e gli amministratori cloud hanno la possibilità di utilizzare il provider di identità della tua organizzazione per un maggiore livello di controllo e comodità degli utenti. Per maggiori informazioni, consulta [Autenticazione](https://help.tableau.com/current/online/it-it/security_auth.htm) e [Autenticazione di Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_auth.htm).

### Ruoli e autorizzazioni

Un ruolo è un insieme di autorizzazioni applicate a un progetto, una cartella di lavoro, una vista o un’origine dati per gestire l’interazione degli utenti. È disponibile un’ampia gamma di autorizzazioni specifiche per ogni asset: visualizzazione, creazione, modifica, eliminazione e altro ancora.

## Sicurezza della rete

**Importante:** a partire dalla versione 2025.2 (Tableau Desktop), dalla versione 2025.3 (Tableau Server) e da giugno 2025 (Tableau Cloud), Tableau utilizza OpenSSL 3.4.x e la sicurezza di livello 2.La sicurezza di livello 2 richiede chiavi di 2048 bit o più.Tutte le chiavi di sicurezza di livello 1 esistenti non funzioneranno più e dovrai generare e distribuire una nuova coppia di chiavi.Se hai generato chiavi con lunghezza di almeno 2048 bit come consigliato, non è necessaria alcuna azione.Per maggiori informazioni, durante la generazione delle chiavi, consulta [Generare una chiave](https://help.tableau.com/current/server/it-it/ssl_cert_create.htm#generate-a-key) nella Guida di Tableau Server.

Tutte le comunicazioni tra gli utenti e Tableau Cloud sono crittografate utilizzando SSL per la trasmissione sicura dei dati. Tableau Cloud supporta il protocollo TLS 1.2 e versioni successive. Per maggiori informazioni sul supporto di TLS, consulta la [community Tableau](https://community.tableau.com/s/question/0D54T00000C5Q4mSAF/important-as-of-january-18th-2019-tableau-online-will-only-support-encrypted-connections-over-tls-12). Diverse tecniche di crittografia garantiscono la sicurezza tra browser, server e repository e viceversa. Inoltre, Tableau Cloud non supporta HTTP/1.0 dopo la migrazione a Salesforce [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1); i clienti devono utilizzare HTTP/1.1 o versione successiva per prestazioni e sicurezza avanzate. Infine, Tableau è dotato di numerosi meccanismi di sicurezza integrati che aiutano a prevenire spoofing, hijacking e attacchi SQL injection, e testa e risponde attivamente a nuove minacce con aggiornamenti mensili.

## Sicurezza delle applicazioni

L’ambiente Tableau Cloud è ospitato in una configurazione multi-tenant che offre la separazione di utenti, dati e metadati tra i clienti.

### Notifiche e-mail

Per migliorare la sicurezza dell’e-mail, Tableau utilizza il protocollo DMARC (Domain-based Message Authentication, Reporting, and Conformance). DMARC, un sistema di convalida dell’e-mail che protegge sia i mittenti che i destinatari da spam, phishing e spoofing, utilizza i protocolli SPF (Sender Policy Framework) e DKIM (DomainKeys Identified Mail) per indicare ai server di posta elettronica come gestire le e-mail non autenticate. Ad esempio, DMARC consente di proteggere gli utenti impedendo a mittenti non autorizzati di inviare e-mail che si spacciano per inviate da Tableau. Le notifiche e-mail realmente inviate da Tableau vengono invece ritenute attendibili e recapitate in modo affidabile.

Il protocollo DMARC è abilitato per impostazione predefinita per tutte le notifiche e-mail di Tableau, inclusi Tableau Cloud Manager e gli inviti, le metriche, gli avvisi basati sui dati, gli errori di aggiornamento e così via dei siti.

## Sicurezza dei dati

Tableau Cloud elimina la necessità di implementare VPN o tunnel nell’ambiente aziendale. Molte origini dati possono essere acquisite come estrazioni e quindi aggiornate regolarmente. Per utilizzare gli aggiornamenti automatici, è necessario incorporare le credenziali nelle informazioni di connessione per l’origine dati. Per le origini dati Google e Salesforce.com, è possibile incorporare credenziali in forma di token di accesso OAuth 2.0.

È possibile definire ulteriori livelli di sicurezza nelle cartelle di lavoro e nelle origini dati aggiungendo filtri dell’utente e dell’origine dati. Tableau offre inoltre una funzionalità Filtro utente che abilita la sicurezza dei dati row-level utilizzando il nome utente, il gruppo o il nome completo dell’utente corrente. I filtri utente consentono di impostare un filtro sui dati in base all’identità della persona che visualizza i dati. Ad esempio, il direttore vendite occidentale potrebbe visualizzare risultati per le vendite in Occidente ma non per altre regioni. I filtri utente vengono impostati quando si pubblicano cartelle di lavoro e origini dati da Tableau Desktop.

Per informazioni sulle alternative che puoi utilizzare per implementare la sicurezza a livello di riga in Tableau, consulta [Panoramica delle opzioni di sicurezza a livello di riga in Tableau](https://help.tableau.com/current/online/it-it/rls_options_overview.htm).

### Conformità HIPAA

Tableau Cloudè conforme all’Health Information and Portability Accountability Act (HIPAA) e può essere fornito in modo conforme all’HIPAA per soddisfare le esigenze degli utenti del settore sanitario e delle scienze biologiche. Per ulteriori informazioni, consulta il white paper "Tableau Cloud and the HIPAA Security Rule" sul sito [Salesforce Trust | Compliance](https://compliance.salesforce.com/en/services/tableau).

### Conformità PCI-DSS

Tableau Cloud è conforme allo standard PCI-DSS (Payment Card Industry Data Security Standard) 4.0. La conformità PCI-DSS di Tableau si basa sul modello della responsabilità condivisa. Questo modello richiede che sia Tableau Cloud, il provider di servizi e i clienti seguano le proprie responsabilità nell'ambito di questo modello, affinché l'ambiente sia completamente conforme allo standard PCI-DSS. Per ulteriori informazioni sull'impegno e le responsabilità di Tableau Cloud e sulle considerazioni chiave da fare nell'ambito del modello di responsabilità condivisa per essere pienamente conforme, consulta il post del blog [Keep Payment and Cardholder Data Secure with PCI-DSS Compliance for Tableau Cloud](https://www.tableau.com/it-it/blog/tableau-cloud-pci-dss-compliant) e il white paper "Tableau Cloud PCI DSS (EN)" sul sito [Salesforce Trust | Conformità](https://compliance.salesforce.com/en/services/tableau).

## Posizione dei dati

Tableau Cloud è ospitato su [Salesforce Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1).

Tableau Cloud è strutturato in modo da consentirti di scegliere la regione in cui sono archiviati il tuo sito e i relativi dati. Come nuovo cliente, puoi selezionare una delle seguenti regioni durante il processo di configurazione del sito: 

<table style="width: 90%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="2">Territorio</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Regione</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">Asia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">Asia Pacifico</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Australia</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">India</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Indonesia</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Giappone</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Singapore</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Corea del Sud</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Europa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Europa</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Germania</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Svizzera</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Regno Unito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Nord America</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Canada</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Québec</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Stati Uniti orientali</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Virginia</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Stati Uniti occidentali</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Oregon</td></tr></tbody></table>

Se necessario, puoi eseguire la migrazione di un sito esistente in una regione diversa tramite il processo di migrazione del sito. Contatta il responsabile dell’account vendite di Tableau per richiedere questa modifica.

Il sito è periodicamente sottoposto a backup nella regione selezionata. Puoi verificare la posizione del tuo sito accedendo a Tableau Cloud, annotando il nome host all’inizio dell’URL e quindi confrontandolo con la colonna **Posizione del sito** in [Indirizzi IP per l’autorizzazione del provider di dati](https://help.tableau.com/current/online/it-it/to_keep_data_fresh.htm#safelist). Ad esempio, gli URL che iniziano con **10ax**, **10ay**, **10az**, **us-west-2b**, **prod-uswest-c** corrispondono alla regione Stati Uniti occidentali - Oregon. I dati corrispondenti a un sito nella regione Stati Uniti occidentali - Oregon vengono archiviati e sottoposti a backup in Oregon.

- Per richiedere un nuovo sito, consulta la pagina del prodotto [Tableau Cloud](https://www.tableau.com/it-it/products/cloud-bi).
- Per maggiori informazioni sulla pianificazione di manutenzione di Tableau Cloud, consulta [Manutenzione del sistema Tableau Cloud](https://help.tableau.com/current/online/it-it/to_maintenance_schedule.htm).

## Vedi anche

[Mantenere i dati aggiornati](https://help.tableau.com/current/online/it-it/to_keep_data_fresh.htm#tableau-online-ip-addresses-for-data-provider-authorization)

[Connessioni OAuth](https://help.tableau.com/current/online/it-it/protected_auth.htm)

[Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm)

[Funzionamento dell’autenticazione SAML](https://help.tableau.com/current/online/it-it/saml.htm)

[Filtro utente](https://help.tableau.com/current/pro/desktop/it-it/help.htm#publish_userfilters.htm) (guida di Tableau)