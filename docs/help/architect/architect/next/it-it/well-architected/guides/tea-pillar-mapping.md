---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 113d52ed9cbe9a9f34b1c6d8b151dec2e80ec3fca9f242b15d4a0cef683152ac
title: Mappatura framework legacy
collection: architect
version: next
locale: it-it
portal_url: https://docs.salesforce.com/architect/next/it-it/well-architected/guides/tea-pillar-mapping.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/tea-pillar-mapping.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 21144ac1343801bc82fdef5a8570616a94521eeca9656cb6919ea0cbcb91e12e
products:
  - Framework ben progettato
  - Architect Site Content Repo
---
# Mappatura framework legacy

<br/>

Il framework Well-Architected legacy era organizzato attorno a tre funzionalità (**affidabile**, **semplice** e **adattabile**) ciascuna con i propri sottopilastri. Il quadro attuale riorganizza tali orientamenti in cinque pilastri. Questa pagina mappa ogni sottopilastro legacy al singolo file in cui la relativa guida è ora **più direttamente affrontata**, in modo da poter passare direttamente da un concetto esistente alla pagina iniziale corrente.

Ogni destinazione si collega a una pagina live. Il nuovo framework suddivide diversi sottopilastri in più di un pilastro, quindi nelle note viene collegata la casa principale (la più indirizzata) e vengono indicate eventuali case secondarie.

<div style="width: 95%; margin: 0 auto;">

## Attestato

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Sottopilastro</th><th style="width: 33%;">Ora Più indirizzato a</th><th style="width: 45%;">Note</th></tr>
</thead>
<tbody>
<tr><td><strong>Sicuro</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/trust">Trust</a></td><td>Sicurezza organizzativa, di sessione e dei dati; ampliata con l'autenticazione agente-utente Agentforce e l'esposizione dei dati.</td></tr>
<tr><td><strong>Affidabile</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability">Affidabilità</a></td><td>Disponibilità, prestazioni e scalabilità; aggiunge Scale Center e ApexGuru. Gli aspetti del ciclo di vita dei dati sono visualizzati anche in <a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/resource-and-cost-optimization">Ottimizzazione risorse e costi</a>.</td></tr>
<tr><td><strong>Conforme</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/fairness">Equità</a></td><td>Standard etici, equità dell'intelligenza artificiale, accessibilità e diritti alla privacy. L'osservanza legale e la residenza dei dati rimangono in <a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/trust">Trust</a>.</td></tr>
</tbody>
</table>

## Facile

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Sottopilastro</th><th style="width: 33%;">Ora Più indirizzato a</th><th style="width: 45%;">Note</th></tr>
</thead>
<tbody>
<tr><td><strong>Intenzionale</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence">Eccellenza operativa</a></td><td>Strategia, definizione delle priorità e governance. Manutenibilità e leggibilità sono disponibili in <a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/resource-and-cost-optimization">Ottimizzazione risorse e costi</a>.</td></tr>
<tr><td><strong>Automatizzato</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence">Eccellenza operativa</a></td><td>Progettazione dei processi e integrità dei dati. La meccanica di blocco/query e il valore aziendale/utile sul capitale investito passano a <a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/resource-and-cost-optimization">Ottimizzazione risorse e costi</a>.</td></tr>
<tr><td><strong>Coinvolgimento</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/fairness">Equità</a></td><td>L'unità operativa rilevante per l'equità (equivalenza fattore di forma/dispositivo, carico cognitivo delle forme, guida in app deliberata) è in Equità.</td></tr>
</tbody>
</table>

## Adattabile

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Sottopilastro</th><th style="width: 33%;">Ora Più indirizzato a</th><th style="width: 45%;">Note</th></tr>
</thead>
<tbody>
<tr><td><strong>Resiliente</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence">Eccellenza operativa</a></td><td>Gestione del ciclo di vita delle applicazioni, risposta agli incidenti operativi. Ripristino di emergenza/continuità passa ad <a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability">Affidabilità</a>; risposta dell'incidente di sicurezza a <a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/trust">Trust</a>.</td></tr>
<tr><td><strong>Componibile</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/resource-and-cost-optimization">Ottimizzazione di risorse e costi</a></td><td>Separazione delle preoccupazioni ed efficienza dell'architettura. Messaggistica/Evento e gestione API in diretta negli <a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/integration-patterns">schemi di integrazione</a>; creazione di pacchetti in <a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence">Eccellenza operativa</a>.</td></tr>
</tbody>
</table>

</div>

---

## Come leggere questa mappa

- **"Now Most Addressed In"** è il file singolo in cui ora risiede la maggior parte delle istruzioni di quel sottopilastro, ovvero il miglior primo clic. Non è l'unico posto in cui viene visualizzato l'argomento.
- **Le scissioni** sono indicate nelle Note quando un sottopilastro è stato deliberatamente diviso tra pilastri (ad esempio, Adherence giuridica: infrastructure/security in Trust, personal rights in Fairness).
- **Coinvolgere (semplificato e utile)** contribuisce con le sue indicazioni rilevanti per l'equità all'equità (equivalenza reattiva/fattore di forma, carico cognitivo delle forme e guida in app deliberata).
