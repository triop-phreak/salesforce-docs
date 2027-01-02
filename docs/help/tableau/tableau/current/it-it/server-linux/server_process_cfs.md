---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4a9acca3e5c63eb04ed134500a7a5d16925a85c98e23c4346c79eb9f125fb5f
title: Servizio file client di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_cfs.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22af2a63f13c95c5871f270b2abd4293bd381daa52dbd10e59098219f8e7c0a2
description: Understand the Tableau Server Client File Service (CFS).
---
[Passa al contenuto principale](#main-content)

# Servizio file client di Tableau Server

Il Servizio file client (CFS) archivia e distribuisce i file necessari a TSM (ad es. certificati, file di personalizzazione, ecc.). I file gestiti dal Servizio file client vengono rinominati e offuscati prima di essere distribuiti. Questo processo esegue inoltre la parametrizzazione degli attributi dei file richiesti dai servizi di Tableau. Di conseguenza, i file non vengono mappati a un singolo percorso di file nel file system. Assicurati di avere un backup su un sistema diverso di tutti i file gestiti da CFS.

I seguenti file sono gestiti dal servizio CFS:

- File di certificato SAML
- File di chiave SAML
- File di metadati IdP SAML
- OpenID.static.file
- Kerberos.keytab file
- File keytab Kerberos LDAP
- File di configurazione Kerberos LDAP
- File di certificato di SSL reciproca
- File di revoca di certificato di SSL reciproca
- File di personalizzazione logo intestazione
- File di personalizzazione logo accesso
- File di personalizzazione logo compatto

I seguenti file non sono gestiti, né distribuiti dal servizio CFS:

- File SSL esterni. I file di certificato e chiave per SSL esterni sono archiviati e gestiti dal servizio di coordinamento. Non è necessario distribuire manualmente questi file.
- File SSL per l’archivio identità LDAP esterno. Devi distribuire manualmente il file del certificato SSL su ogni nodo del cluster. Vedi [Configurare il canale crittografato per l’archivio identità esterno LDAP](https://help.tableau.com/current/server-linux/it-it/config_encrypt_ldap.htm).

Il Servizio file client funziona come l’archivio file per i file necessari per i servizi aziendali. Per impostazione predefinita, CFS è installato solo nel nodo iniziale dell’installazione di Tableau Server. Per configurare CFS per la disponibilità elevata, ti consigliamo di configurare un’istanza di CFS in ogni nodo in cui distribuisci il servizio di coordinamento.

In un cluster, se si verifica un problema in un nodo che esegue l’unica istanza di CFS, tutti i file gestiti da CFS andranno persi e dovrai ripopolare CFS con tali file reimportando i certificati e le immagini personalizzate e apportando eventuali modifiche alla configurazione correlate.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Client File Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  Client File Service non è visibile nella pagina di stato. Utilizza la CLI di TSM per visualizzare lo stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Client File Service si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>clientfileservice</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

Cosa succede quando un processo CFS ha esito negativo? Nulla, purché esista ancora almeno un processo CFS funzionante nel cluster. Il controller reindirizzerà le richieste di trasferimento file all’altro processo di lavoro CFS.

I processi del Servizio file client non riusciti si riavviano automaticamente purché il computer stesso sia integro.