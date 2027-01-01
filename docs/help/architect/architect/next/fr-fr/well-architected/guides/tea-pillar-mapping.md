---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 6bd1570d15274970786f1340776f243943e80d4e0018465a58255ece083dafe0
title: Mappage de l'infrastructure héritée
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/well-architected/guides/tea-pillar-mapping.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/tea-pillar-mapping.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: edd7e64ae520b319bb7456a62becc76d793f39727675ada3bef6b2a11fe5c7a1
products:
  - Infrastructure bien architecturée
  - Architect Site Content Repo
---
# Mappage de l'infrastructure héritée

<br/>

Le Cadre bien archivé hérité s'articulait autour de trois capacités – **de confiance**, **facile** et **adaptable** – chacune ayant ses propres sous-piliers. Le cadre actuel réorganise ces orientations en cinq piliers. Cette page mappe chaque sous-pilier hérité avec le fichier unique où ses conseils sont maintenant **les plus directement abordés**. Vous pouvez ainsi passer directement d'un concept existant à son accueil actuel.

Chaque destination pointe vers une page live. Le nouveau cadre divise plusieurs sous-piliers entre plusieurs piliers. Par conséquent, nous lions le domicile principal (le plus souvent abordé) et appelons les résidences secondaires dans les notes.

<div style="width: 95%; margin: 0 auto;">

## Approuvé

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Sous-pilier</th><th style="width: 33%;">Désormais le plus abordé dans</th><th style="width: 45%;">Notes</th></tr>
</thead>
<tbody>
<tr><td><strong>Sécurisé</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/trust">Trust</a></td><td>sécurité de l'organisation, des sessions et des données; étendue avec l'authentification agent-utilisateur Agentforce et l'exposition aux données.</td></tr>
<tr><td><strong>Fiable</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/reliability">Fiabilité</a></td><td>Disponibilité, performance et évolutivité ; ajoute Scale Center et ApexGuru. Les aspects du cycle de vie des données sont également affichés dans <a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization">Optimisation des ressources</a> et des coûts.</td></tr>
<tr><td><strong>Conforme</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/fairness">Équité</a></td><td>Normes éthiques, équité en IA, accessibilité et droits à la vie privée. L'adhésion légale et la résidence des données restent dans <a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/trust">Trust</a>.</td></tr>
</tbody>
</table>

## Facile

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Sous-pilier</th><th style="width: 33%;">Désormais le plus abordé dans</th><th style="width: 45%;">Notes</th></tr>
</thead>
<tbody>
<tr><td><strong>Intentionnel</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence">Excellence opérationnelle</a></td><td>Stratégie, priorité et gouvernance. Maintenabilité et lisibilité en direct dans <a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization">Optimisation des ressources</a> et des coûts.</td></tr>
<tr><td><strong>Automatisé</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence">Excellence opérationnelle</a></td><td>Conception de processus et intégrité des données. Mécanique de transfert en masse/requête et valeur métier/retour sur investissement vers l'<a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization">optimisation des ressources</a> et des coûts.</td></tr>
<tr><td><strong>Engagement</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/fairness">Équité</a></td><td>L'utilisation de l'expérience utilisateur pertinente pour l'équité (équivalence entre le facteur de forme et l'appareil, charge cognitive des formes, guide délibéré dans l'application) est équitable.</td></tr>
</tbody>
</table>

## Adaptable

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Sous-pilier</th><th style="width: 33%;">Désormais le plus abordé dans</th><th style="width: 45%;">Notes</th></tr>
</thead>
<tbody>
<tr><td><strong>Résilient</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence">Excellence opérationnelle</a></td><td>Gestion du cycle de vie des applications, réponse aux incidents opérationnels. Reprise après sinistre/continuité passe à <a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/reliability">Fiabilité</a>; intervention en cas d ' incident de sécurité à <a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/trust">Fire</a></td></tr>
<tr><td><strong>Composable</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization">Optimisation des ressources et des coûts</a></td><td>Séparation des préoccupations et efficacité de l'architecture. Messagerie/Soirée et gestion d'API live dans <a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/integration-patterns">Integration Patterns</a>; packaging dans <a href="https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence">Operational Excellence</a>.</td></tr>
</tbody>
</table>

</div>

---

## Comment lire cette carte

- **« Now Most Addressed In »** est le fichier unique où réside maintenant la majeure partie des directives de ce sous-pilier — le meilleur premier clic. Ce n'est pas le seul endroit où la rubrique est affichée.
- Les **parts** sont indiquées dans les Notes lorsqu'un sous-pilier a été délibérément divisé entre les piliers (par exemple, Adhésion juridique : infrastructure/sécurité dans Trust, droits personnels dans Fairness).
- **Engagement (rationnalisé et utile)** contribue à l'équité avec ses conseils pertinents (équivalence réactive/facteur de forme, charge cognitive des formulaires et guide délibéré dans l'application).
