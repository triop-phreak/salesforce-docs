---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 89c6adab87ad481dec263d9f286984f1d8772f1a2376c3798f475614b99c49a2
title: Modèles et anti-modèles
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/well-architected/guides/patterns-and-anti-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/patterns-and-anti-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 072f6bcc977d19e0231d5355ac42eb94a1fe9da176171f12adbee63fa298ad90
products:
  - Infrastructure bien architecturée
  - Architect Site Content Repo
---
# Explorateur de modèles et d'anti-modèles


Des schémas architecturaux éprouvés (✅) et des pièges courants à éviter (⚠️) organisés par les six piliers de l'infrastructure bien architecturée.

---

## Trust

Protégez votre solution, ses données et ses utilisateurs grâce à une sécurité moderne, un accès sans privilège, des contrôles de confidentialité et une gouvernance claire.

<table>
<tr>
<th colspan="3">Trust - Modèles et anti-modèles</th>
</tr>
<tr>
<td><b>Identité et accès</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/trust-identity-access-patterns">Authentification, Autorisation, Comptes à impact critique, Cycle de vie de l'identité</a></li></ul></td>
<td><b>Protection des données et confidentialité</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/trust-data-protection-patterns">Classification des données, Cryptage, Masquage, Confidentialité par conception, Résidence des données</a></li></ul></td>
<td><b>Conformité et gouvernance</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/trust-compliance-patterns">Conformité réglementaire, Parcours d'audit, Dispositif de sécurité, Gestion des risques</a></li></ul></td>
</tr>
<tr>
<td><b>Réaction incidente</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/trust-incident-response-patterns">Détection, Triage, Police scientifique, Reprise, Examen postérieur à l'incident</a></li></ul></td>
<td><b>Responsabilité partagée</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/trust-shared-responsibility-patterns">Responsabilités de la plate-forme par rapport aux clients, certifications, limites de conformité</a></li></ul></td>
<td></td>
</tr>
</table>

---

## Fiabilité

Conçu pour une disponibilité continue, une reprise rapide après une interruption et la capacité d'évoluer face à une demande inattendue.

<table>
<tr>
<th colspan="3">Fiabilité - Modèles et anti-modèles</th>
</tr>
<tr>
<td><b>Disponibilité et performance</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/reliability-availability-performance-patterns">Gestion des risques, Atténuation des défaillances, SLO, Haute disponibilité, Latence, Débit</a></li></ul></td>
<td><b>Évolutivité et capacité</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/reliability-scalability-patterns">Modélisation des données, Volume de données, Charges en masse, Limites du gouverneur, Échelle horizontale</a></li></ul></td>
<td><b>Reprise après sinistre</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/reliability-disaster-recovery-patterns">Sauvegarde et restauration, Continuité des activités, RPO/RTO, Redondance</a></li></ul></td>
</tr>
</table>

---

## Excellence opérationnelle

Intégrez une observabilité complète à votre solution et gérez-la à l’aide de procédures et d’automatisations bien définies.

<table>
<tr>
<th colspan="3">Excellence opérationnelle - Modèles et anti-modèles</th>
</tr>
<tr>
<td><b>DevOps et gestion des versions</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence-devops-patterns">Développement piloté par la source, Stratégie d'environnement, Gestion des versions, CI/CD, Tests, Empaquetage</a></li></ul></td>
<td><b>Automatisation et efficacité</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence-automation-patterns">Indicateurs de performance clés, Logique opérationnelle, Conception de processus, Intégrité des données, Traitement des erreurs</a></li></ul></td>
<td><b>Observabilité</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence-observability-patterns">Surveillance, Consigne, Alerte, SLI/SLO, Santé de la plate-forme</a></li></ul></td>
</tr>
<tr>
<td><b>Gestion des incidents</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence-incident-patterns">Détection, Astreinte, Escalade, Examen postérieur à l'incident, Runbooks</a></li></ul></td>
<td></td>
<td></td>
</tr>
</table>

---

## Optimisation des ressources et des coûts

Utilisez efficacement les ressources, réduisez la latence, gardez les systèmes composables, maintenez les performances au fil du temps et adaptez vos dépenses à la valeur métier que vous offrez.

<table>
<tr>
<th colspan="3">Optimisation des ressources et des coûts - Modèles et anti-modèles</th>
</tr>
<tr>
<td><b>Qualité et maintenance du code</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization-code-quality-patterns">Standard vs Custom, Dette technique, Normes de conception, Documentation, Gouvernance</a></li></ul></td>
<td><b>Architecture &amp; Composabilité</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization-architecture-patterns">Unités fonctionnelles, Séparation des préoccupations, Gestion des états, Gestion des API, Messagerie</a></li></ul></td>
<td><b>Optimisation des licences</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization-license-patterns">Right-Sizing, Add-Ons, Gouvernance, Contrats, Impact multi-organisations</a></li></ul></td>
</tr>
<tr>
<td><b>Stockage &amp; API</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization-storage-api-patterns">Cycle de vie des données, Stockage de fichiers, Stratégie sandbox, Efficacité des API</a></li></ul></td>
<td><b>Gouvernance des coûts</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization-governance-patterns">Surveillance, Budgets, FinOps, Build vs Buy</a></li></ul></td>
<td><b>Modèles agentiques</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization-agentic-patterns">Conception d'agents pour l'efficacité des ressources et des coûts</a></li></ul></td>
</tr>
</table>

---

## Équité

Assurez-vous que votre solution est accessible, non discriminatoire et transparente, avec une supervision humaine appropriée des décisions pilotées par l’IA.

<table>
<tr>
<th colspan="2">Équité - Modèles et anti-modèles</th>
</tr>
<tr>
<td><b>Accessibilité et expérience utilisateur</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/fairness-accessibility-patterns">Conformité WCAG, Prise en charge du lecteur d'écran, Navigation au clavier, Conception visuelle, Test d'accessibilité</a></li></ul></td>
<td><b>IA Éthique et gouvernance</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/fairness-ai-ethics-patterns">Détection des biais, Atténuation, Explicabilité, Surveillance humaine, Non-discrimination, Consentement, Conformité réglementaire, Pistes de vérification</a></li></ul></td>
</tr>
</table>

---

