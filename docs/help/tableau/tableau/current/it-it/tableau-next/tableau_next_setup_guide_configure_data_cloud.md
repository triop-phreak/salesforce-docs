---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 205260fa4903fd65df6bfbf9f6d5f78d63e11db9b1795c31278ae96fa7aa05b1
title: Fase 2. Configurare Data Cloud e abilitare Tableau Next
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/tableau-next/tableau_next_setup_guide_configure_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide_configure_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4fbc0fc4a42db5f3f524ceef5189e0b2700dea0f6eb2115ee6985522f9a68014
description: "Step 2 of Tableau Next setup: configure Data 360 and enable Tableau Next."
products:
  - Tableau Next
---
[Passa al contenuto principale](#main-content)

# Fase 2. Configurare Data Cloud e abilitare Tableau Next

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

**Chi esegue questa fase?** Amministratore Salesforce o utenti con insiemi di autorizzazioni Amministratore Tableau Next.

**Informazioni su questa fase:** Tableau Next utilizza Data 360 per ospitare e gestire tutti i suoi dati. Dopo l’abilitazione e la configurazione di Data 360 e di Tableau Next, gli utenti devono ricevere i relativi insiemi di autorizzazioni.

**Nota:** questa fase si limita alla configurazione di Data 360 e non aggiunge dati. I dati, necessari per utilizzare Tableau Next, vengono aggiunti più avanti in questa guida.

## Abilitare Tableau Next nella configurazione di Salesforce

**Perché:** questa fase attiva Tableau Next. Questa operazione è necessaria per poter aggiungere le autorizzazioni, le funzionalità e i dati di Tableau Next.

Come fare

1. Nella casella Ricerca veloce in Imposta, digita `Tableau Next`, quindi selezionaImpostazione Tableau Next.
2. Attiva Tableau Next.
3. Da Tableau Next, scegli Amministrazione dall’angolo in basso a sinistra.
4. Fai clic su Impostazioni.
5. Attiva l’interruttore per Connettori beta.

Se l’abilitazione di Tableau Next è già stata eseguita, un utente dell’organizzazione potrebbe avere già configurato Prestazioni marketing per Marketing Cloud.

## Assegnare insiemi di autorizzazioni Data 360 e Tableau Next agli utenti

**Perché:** gli utenti devono disporre delle autorizzazioni di Data 360 e Tableau Next per accedere ai dati in Tableau Next. I diversi insiemi di autorizzazioni di Tableau Next, ciascuno abbinato all’insieme di autorizzazioni Data 360 richiesto, controllano le operazioni che gli utenti possono eseguire in Tableau Next e in Data 360. In questa fase, assegnerai agli utenti gli insiemi di autorizzazioni sia di Tableau Next che di Data 360.

Per informazioni sulle licenze necessarie per questi insiemi di autorizzazioni, consulta [Insiemi di autorizzazioni e licenze Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5).

<table style="width: 100%;border-top-left-radius: ;border-top-right-radius: ;border-bottom-right-radius: ;border-bottom-left-radius: ;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Insieme di autorizzazioni <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td style="font-weight: bold;">Descrizione dell’insieme di autorizzazioni <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td style="font-weight: bold;">Requisiti per l’insieme di autorizzazioni Data 360</td></tr><tr><td>Amministratore illimitato Tableau</td><td>Consente l’accesso a Impostazione <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> e l’accesso in modifica alle funzionalità di <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> nell’ambiente di produzione. L’accesso include carichi di lavoro illimitati di approfondimenti analitici e analisi agentica.</td><td>Architetto Data Cloud</td></tr><tr><td>Analista piattaforma illimitata Tableau</td><td>Consente l’accesso in modifica alle funzionalità di <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> nelle organizzazioni di produzione. L’accesso include carichi di lavoro illimitati di approfondimenti analitici e analisi agentica.</td><td>Architetto Data Cloud</td></tr><tr><td>Analista self-service illimitato Tableau</td><td>Consente l’accesso in modifica alle funzionalità di <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> nelle organizzazioni personali e l’accesso in sola visualizzazione nell’organizzazione di produzione. L’accesso include carichi di lavoro illimitati di approfondimenti analitici e analisi agentica.</td><td>Utente Data Cloud</td></tr><tr><td>Consumatore self-service illimitato Tableau</td><td>Consente l’accesso in sola visualizzazione alle funzionalità di <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>. L’accesso include carichi di lavoro illimitati di approfondimenti analitici e analisi agentica.</td><td>Utente Data Cloud</td></tr><tr><td>Consumatore <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> (illimitato)</td><td>L’utente può visualizzare le dashboard, le cartelle di lavoro e le metriche di <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>. L’accesso include carichi di lavoro illimitati di approfondimenti analitici e analisi agentica.</td><td>Utente Data Cloud</td></tr><tr><td>Amministratore <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utente può impostare <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> e assegnare autorizzazioni utente e dispone dell’accesso in modifica alle funzionalità di <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> nell’ambiente di produzione.</td><td>Architetto Data Cloud</td></tr><tr><td>Analista piattaforma <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utente dispone dell’accesso in modifica alle funzionalità di <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> nell’ambiente di produzione.</td><td>Architetto Data Cloud</td></tr><tr><td>Analista self-service <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utente può visualizzare le dashboard, le cartelle di lavoro e le metriche di <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Utente Data Cloud</td></tr><tr><td>Consumatore <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utente può visualizzare le dashboard, le cartelle di lavoro e le metriche di <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Utente Data Cloud</td></tr><tr><td>Consumatore limitato <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utente dispone dell’accesso in sola lettura alle app intelligenti di <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Utente Data Cloud</td></tr><tr><td>App incluse <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>. L’utente può visualizzare analisi di <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> preconfezionate.</td><td>Utente Data Cloud</td></tr></tbody></table>

Come fare

Prima di assegnare le autorizzazioni, crea un elenco di utenti e utilizza la tabella precedente per identificare l’insieme di autorizzazioni Tableau Next e l’insieme di autorizzazioni Data Cloud corrispondente di cui ciascun utente ha bisogno.

1. Da Imposta, nella casella Ricerca veloce, digita `Users` e seleziona Utenti.
2. Seleziona un utente e fai clic su Assegnazioni dell’insieme di autorizzazioni.
3. Fai clic su Modifica assegnazioni.
4. Seleziona un insieme di autorizzazioni Tableau Next per l’utente dalla tabella precedente.
5. Seleziona l’insieme di autorizzazioni Architetto Data Cloud e fai clic su Aggiungi.
6. Seleziona l’insieme di autorizzazioni Amministratore Tableau Next o Amministratore illimitato Tableau Next e fai clic su Aggiungi.
7. Salva.

Ripeti questa fase per ciascun utente dell’elenco.

### Aggiungere utenti per insieme di autorizzazioni

Se devi assegnare autorizzazioni a un numero elevato di utenti, puoi aggiungere più utenti contemporaneamente a un insieme di autorizzazioni. A tale scopo, devi raggruppare gli utenti in base agli insiemi di autorizzazioni di cui hanno bisogno in Tableau Next e Data 360, quindi aggiungi tali utenti agli insiemi di autorizzazioni Analista piattaforma Tableau Next e Architetto Data Cloud.

1. Da Imposta, nella casella Ricerca veloce, digita `Permission` e seleziona Insiemi di autorizzazioni.
2. Seleziona l’insieme di autorizzazioni Tableau Next appropriato.
3. Fai clic su Gestisci assegnazioni.
4. Fai clic su Aggiungi assegnazioni.
5. Scegli uno o più utenti selezionando la casella accanto al nome corrispondente.
6. Fai clic su Assegna.
7. Ripeti questa fase per gli stessi utenti, selezionando l’insieme di autorizzazioni Data Cloud appropriato.

## Il gioco è fatto!

Congratulazioni! Nella tua organizzazione Salesforce sono ora presenti Data Cloud e Tableau Next, oltre agli utenti con le autorizzazioni Data Cloud e Tableau Next. Aggiungerai dati in Data Cloud in una fase successiva. Continua con la prossima fase per configurare le funzionalità più notevoli di Tableau Next.

_Passa a_ [Fase 3. Abilitare l’intelligenza artificiale generativa](https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide_enable_gen_ai.htm)

## Risorse

- [Insiemi di autorizzazioni di Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Configurazione della fonte di dati in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5)
- [Insiemi di autorizzazioni e licenze Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) e [Assegnazione a un utente di un insieme di autorizzazioni Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)
- Video: [Configurazione dell’amministratore di Tableau Next](https://salesforce.vidyard.com/watch/2uKhbtkYpmmxQ67zkZhGjV) (in inglese)