---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: cbc9faea5f1571cc9cd4c72ca1c38d0e15295310b9fc823b653039daf5e3baeb
title: Pattern e anti-pattern
collection: architect
version: next
locale: it-it
portal_url: https://docs.salesforce.com/architect/next/it-it/well-architected/guides/patterns-and-anti-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/patterns-and-anti-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 4177d4cd2ad84dce56370719e38d30860c59d9ab4a02c7d8f42cfb6cb641fc73
products:
  - Framework ben progettato
  - Architect Site Content Repo
---
# Explorer schemi e anti-schemi


Modelli architettonici collaudati (✅) e insidie comuni da evitare (⚠️) organizzati dai sei pilastri del framework ben progettato.

---

## Trust

Proteggere la soluzione, i suoi dati e i suoi utenti attraverso una sicurezza moderna, l'accesso con privilegi minimi, controlli della privacy e una governance chiara.

<table>
<tr>
<th colspan="3">Trust - Modelli e Anti-schemi</th>
</tr>
<tr>
<td><b>Identità e accesso</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/trust-identity-access-patterns">Autenticazione, Autorizzazione, Account con impatto critico, Ciclo di vita dell'identità</a></li></ul></td>
<td><b>Protezione dei dati e privacy</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/trust-data-protection-patterns">Classificazione dei dati, Crittografia, Mascheramento, Privacy by Design, Residenza dati</a></li></ul></td>
<td><b>Conformità e governance</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/trust-compliance-patterns">Conformità normativa, Itinerari di controllo, Postura di sicurezza, Gestione dei rischi</a></li></ul></td>
</tr>
<tr>
<td><b>Risposta all'incidente</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/trust-incident-response-patterns">Rilevamento, Triage, Scientifica, Ripristino, Revisione post-incidente</a></li></ul></td>
<td><b>Responsabilità condivisa</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/trust-shared-responsibility-patterns">Responsabilità della piattaforma rispetto al cliente, certificazioni, limiti di conformità</a></li></ul></td>
<td></td>
</tr>
</table>

---

## Affidabilità

Progettare per garantire una disponibilità continua, un ripristino rapido dopo le interruzioni e la capacità di scalare in caso di domanda imprevista.

<table>
<tr>
<th colspan="3">Affidabilità - Schemi e anti-schemi</th>
</tr>
<tr>
<td><b>Disponibilità e prestazioni</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability-availability-performance-patterns">Gestione dei rischi, Mitigazione dei guasti, SLO, Alta disponibilità, Latenza, Rendimento</a></li></ul></td>
<td><b>Scalabilità e capacità</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability-scalability-patterns">Modellazione dei dati, Volume di dati, Carichi in blocco, Limiti governor, Scalabilità orizzontale</a></li></ul></td>
<td><b>Ripristino di emergenza</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability-disaster-recovery-patterns">Backup e ripristino, Continuità operativa, RPO/RTO, Ridondanza</a></li></ul></td>
</tr>
</table>

---

## Eccellenza operativa

Creare una soluzione osservabile completa e gestirla attraverso procedure e automazioni ben definite.

<table>
<tr>
<th colspan="3">Eccellenza operativa - Schemi e anti-schemi</th>
</tr>
<tr>
<td><b>DevOps &amp; Gestione dei rilasci</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence-devops-patterns">Sviluppo basato sulla fonte, Strategia ambientale, Gestione dei rilasci, CI/CD, Test, Pacchettizzazione</a></li></ul></td>
<td><b>Automazione ed efficienza</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence-automation-patterns">KPI, Logica operativa, Progettazione dei processi, Integrità dei dati, Gestione degli errori</a></li></ul></td>
<td><b>Osservabilità</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence-observability-patterns">Monitoraggio, Registrazione, Avviso, SLI/SLO, Stato piattaforma</a></li></ul></td>
</tr>
<tr>
<td><b>Gestione incidenti</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence-incident-patterns">Rilevamento, Su chiamata, Inoltro al livello superiore, Revisione post-incidente, Runbook</a></li></ul></td>
<td></td>
<td></td>
</tr>
</table>

---

## Ottimizzazione delle risorse e dei costi

Utilizzare le risorse in modo efficiente, ridurre al minimo la latenza, mantenere i sistemi componibili, sostenere le prestazioni nel tempo e allineare quanto speso al valore aziendale offerto.

<table>
<tr>
<th colspan="3">Ottimizzazione delle risorse e dei costi - Schemi e antischemi</th>
</tr>
<tr>
<td><b>Qualità e manutenibilità del codice</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/resource-and-cost-optimization-code-quality-patterns">Standard e personalizzato, Debito tecnico, Standard di progettazione, Documentazione, Governance</a></li></ul></td>
<td><b>Architettura e componibilità</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/resource-and-cost-optimization-architecture-patterns">Unità funzionali, Separazione delle preoccupazioni, Gestione statale, Gestione API, Messaggistica</a></li></ul></td>
<td><b>Ottimizzazione delle licenze</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/resource-and-cost-optimization-license-patterns">Dimensioni corrette, Componenti aggiuntivi, Governance, Contratti, Impatto multi-organizzazioni</a></li></ul></td>
</tr>
<tr>
<td><b>Memoria &amp; API</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/resource-and-cost-optimization-storage-api-patterns">Ciclo di vita dei dati, Archiviazione file, Strategia Sandbox, Efficienza API</a></li></ul></td>
<td><b>Governance dei costi</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/resource-and-cost-optimization-governance-patterns">Monitoraggio, Budget, FinOps, Build vs Buy</a></li></ul></td>
<td><b>Schemi agente</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/resource-and-cost-optimization-agentic-patterns">Progettazione di agenti per l'efficienza delle risorse e dei costi</a></li></ul></td>
</tr>
</table>

---

## Equità

Assicurarsi che la soluzione sia accessibile, non discriminatoria e trasparente, con la supervisione umana appropriata delle decisioni basate sull'intelligenza artificiale.

<table>
<tr>
<th colspan="2">Equità - Modelli e Anti-schemi</th>
</tr>
<tr>
<td><b>Accessibilità ed esperienza utente</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/fairness-accessibility-patterns">Conformità WCAG, Supporto per screen reader, Navigazione da tastiera, Progettazione visiva, Test di accessibilità</a></li></ul></td>
<td><b>Etica e governance dell'intelligenza artificiale</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/fairness-ai-ethics-patterns">Rilevamento bias, Attenuazione, Spiegabilità, Supervisione umana, Non discriminazione, Consenso, Conformità normativa, Itinerari di controllo</a></li></ul></td>
</tr>
</table>

---

