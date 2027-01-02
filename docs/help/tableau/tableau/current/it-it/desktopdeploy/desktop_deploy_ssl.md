---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b5a10b9ef9e146fe5f9e1df203b7b3d4c453528d1788787939fb85a5d0fca80
title: Configurare SSL
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/desktopdeploy/desktop_deploy_ssl.md
canonical_url: https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f88afedeedc1778526ac05d5cea6bec35c6ba37183c86a79f3b0dfc49df5d3c3
description: Configure SSL to connect Tableau Desktop and Prep Builder to a server using SSL.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Configurare SSL

Facoltativamente, puoi configurare la crittografia Secure Socket Layer (SSL) per connettere Tableau Desktop e Prep Builder a un server che utilizza SSL. Devi verificare che il certificato di origine necessario sia installato nel computer in cui sono installati Tableau Desktop e Prep.

**Importante:** è in corso l’upgrade di Tableau da OpenSSL 3.1.0 a OpenSSL 3.4.0. Questa modifica verrà applicata a giugno 2025 per Tableau Cloud e alla versione 2025.2.0 per Tableau Desktop e Tableau Prep. Tableau Server inizierà a utilizzare OpenSSL 3.4.0 nella versione 2025.3. Questa modifica è importante perché OpenSSL 3.4.0 utilizza per impostazione predefinita la sicurezza di livello 2, che richiede chiavi lunghe almeno 2048 bit. Tableau consiglia da anni chiavi di questa lunghezza, ma se scegli di utilizzare la sicurezza di livello 1 dovrai generare e distribuire nuove coppie di chiavi. Se hai generato e utilizzato chiavi a 2048 bit o più lunghe come consigliato, non sono necessarie altre azioni. Per ulteriori informazioni sulla generazione di chiavi, consulta [Generare una chiave SSL](https://help.tableau.com/current/server/it-it/ssl_cert_create.htm#generate-a-key) nella Guida di Tableau Server.

Per completare questa procedura, rivolgiti al Reparto IT o all’Amministratore di sistema.

Per informazioni su come configurare Tableau Server per utilizzare la crittografia SSL, vedi [Configurare SSL esterno](https://help.tableau.com/current/server/it-it/ssl_config.htm).

## Configurare SSL per Tableau Desktop e Tableau Prep Builder

**Windows**

1. Copia il file del certificato (.crt) sul computer su cui è in esecuzione Tableau Desktop o Tableau Prep Builder.
2. Fai doppio clic sul file del certificato, fai clic su Installa certificatoe quindi fai clic su **Avanti**.
3. Seleziona Inserire tutti i certificati nel seguente archivio.
    
    Fai clic su sfoglia e seleziona Autorità di certificazione fidata e quindi fai clic su OK > Avanti > Fine.
4. Verifica che il file catena dei certificati SSL sia configurato in Tableau Server.
5. Attendi il completamento del processo di importazione, quindi fai clic su OK.
6. Verifica che non vi siano certificati duplicati per Tableau Server CA nell’archivio certificati di Windows.
    
    1. Dal menu Start, digita `certmgr`, quindi apri Gestione certificati del computer.
    2. Passa a Autorità di certificazione fidata\> Certificati.
    3. Se sono presenti certificati duplicati per Tableau Server, apri ognuno di essi e controlla il Numero di serie nella scheda Dettagli .
    4. Elimina tutti i certificati di Tableau Server con numeri seriali che non corrispondono al certificato Tableau Server corretto.
    5. Segui le fasi 3 e 4 per eventuali certificati duplicati di Tableau Server in Autorità di certificazione intermedia > Certificati.

**Mac**

1. Verifica che il file catena dei certificati SSL sia configurato in Tableau Server.
2. Aggiungi il certificato di origine al portachiavi del computer per assicurarti che l’autorità di certificazione sia considerata attendibile dal computer. Per maggiori informazioni, consulta [Aggiungere certificati a un portachiavi utilizzando Accesso Portachiavi sul Mac](https://support.apple.com/it-it/guide/keychain-access/kyca2431/mac) nel sito del supporto Apple.
    
    **Dichiarazione di non responsabilità**: anche se facciamo ogni sforzo per garantire che i link a siti esterni siano esatti, aggiornati e pertinenti, Tableau non può assumersi la responsabilità per l’accuratezza o l’aggiornamento delle pagine mantenute da fornitori esterni. Contatta il sito esterno per informazioni sul suo contenuto.