---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23affb3279ce3345ad78a817d7f2b2f4f2c839dd7d5064c09822d9cade452850
title: Configurer un composant Web Lightning Tableau Pulse
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/lwc_tableau_pulse.md
canonical_url: https://help.tableau.com/current/online/fr-fr/lwc_tableau_pulse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a92815c6812036df52bea5a3475ce942632f8d573eac8a9a2e8097dfb16b467
description: Configure a Tableau Pulse Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Configurer un composant Web Lightning Tableau Pulse

Le composant Web Lightning (LWC) Tableau Pulse permet aux clients Salesforce de glisser-déposer des métriques Tableau Pulse intégrées depuis Tableau Cloud vers des pages Salesforce Lightning. Le composant Web Lightning pour Tableau Pulse prend en charge l’intégration dans les pages d’application, d’accueil et d’enregistrements, ainsi que dans Experience Cloud et la barre d’utilitaires de Salesforce.

Pour savoir comment activer un composant Web Lightning Tableau, ajouter une URL de confiance, configurer l’authentification transparente et le mappage d’hôtes, et ajouter un composant à une page Lightning, consultez [Configuration des composants Web Lightning Tableau](https://help.tableau.com/current/online/fr-fr/lwc_seamless_auth.htm).

Après avoir ajouté un composant Web Lightning Tableau Pulse à votre page Lightning, configurez les champs du composant.

Champ de composantDescription<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Champ de composant</strong></td><td><strong>Description</strong></td></tr><tr><td>URL de Tableau&nbsp;Pulse</td><td>Ce champ est obligatoire. Saisissez l’URL de la page ou de la métrique Tableau Pulse que vous souhaitez intégrer.</td></tr><tr><td>ID pour le site</td><td>Ce champ est requis pour une authentification transparente si aucun mappage d’hôtes n’est spécifié pour l’URL utilisée dans le champ <strong>URL Tableau Pulse</strong>. S’il existe un mappage d’hôtes pour le site Tableau, le contenu de ce champ est ignoré.</td></tr><tr><td>Hauteur</td><td>Hauteur en pixels. Lorsque la valeur par défaut est 0, la hauteur s’ajuste automatiquement pour s’adapter au mieux à la disposition sélectionnée.</td></tr><tr><td>Disposition</td><td>Détermine la taille et le niveau de détail affichés. Choisissez entre Complet, Compact ou Mini.</td></tr><tr><td>Nom des définitions UAF</td><td><p><strong>Pages Application, Accueil et Enregistrements</strong></p><p>Sélectionnez parmi les définitions de revendication UAF configurées dans les paramètres de définition de revendication UAF de Tableau.</p><p>Pour ajouter une définition&nbsp;:</p><ol><li value="1"><p>Sélectionnez <span class="uicontrol">Sélectionner…</span>.</p></li><li value="2"><p>Utilisez les flèches pour déplacer les définitions disponibles vers le champ <span class="uicontrol">Sélectionné</span>.</p></li><li value="3"><p>Sélectionnez <span class="uicontrol">OK</span>.</p></li></ol><p><strong>Pages Experience Cloud et barre d’utilitaires Salesforce</strong></p><p>Saisissez une liste séparée par des virgules de noms de définitions de revendication UAF. Pour copier les noms des définitions, depuis l’application Salesforce, accédez à la page de configuration <span class="uicontrol">Définition des revendications Tableau UAF</span> et sélectionnez <span class="uicontrol">Copier</span>.</p></td></tr><tr><td>Mode débogage</td><td>Cochez la case pour activer le mode débogage.</td></tr><tr><td>Activer/désactiver l’option Forcer l’actualisation</td><td>Lors de la résolution de problèmes, vous pouvez activer cette case à cocher pour actualiser uniquement ce composant au lieu d’actualiser l’intégralité de la page Générateur d’application Lightning ou tous les composants de la page Lightning.</td></tr><tr><td>Définir la visibilité des composants&nbsp;: Filtres</td><td><p>Créez des filtres pour définir quand afficher le composant. Par exemple, vous pouvez filtrer sur un utilisateur spécifique, des autorisations ou un facteur de forme de périphérique.</p><p>Pour ajouter un filtre&nbsp;:</p><ol><li value="1">Sélectionnez <span class="uicontrol">Ajouter une Filtre</span>.</li><li value="2">Choisissez <span class="uicontrol">Sélectionner </span>pour choisir un champ auquel appliquer un filtre.</li><li value="3">Complétez votre sélection, puis sélectionnez <span class="uicontrol">Terminé</span>.</li><li value="4">Cliquez sur <span class="uicontrol">Terminé</span> pour enregistrer votre filtre.</li></ol><p><strong>Important</strong>&nbsp;: vous devez saisir les noms de champs tels qu’ils sont définis dans la source de données. Par exemple, si la source de données est en anglais, mais que les champs de la source de données ont été traduits en japonais pour un utilisateur, l’utilisateur doit saisir le nom du champ anglais d’origine.</p></td></tr><tr><td>Filtres statiques</td><td>Ajoutez des filtres statiques à la métrique Tableau Pulse (par exemple, Région=Nord).</td></tr></tbody></table>

### Champs disponibles uniquement sur les pages d’enregistrement

Les champs suivants permettent de filtrer dynamiquement jusqu’à deux champs. Par exemple, vous pouvez filtrer sur « ID de compte » en utilisant la case à cocher et « État/Province » avec les filtres avancés.

Champ de composantDescription

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Champ de composant</strong></td><td><strong>Description</strong></td></tr><tr><td>Filtrer sur l’ID d’enregistrement</td><td>Utilisé pour le filtrage dynamique de la vue à l’aide de l’ID d’enregistrement. Le nom du champ dans la source de données de la métrique Pulse doit correspondre au format «&nbsp;ID de type d’enregistrement&nbsp;» et est sensible à la casse. Par exemple, si la page Lightning concerne les enregistrements de compte, le champ dans la métrique Pulse doit être nommé «&nbsp;ID de compte&nbsp;».</td></tr><tr><td>Nom du filtre dynamique Tableau</td><td>Utilisé pour le filtrage dynamique à l’aide d’un champ spécifique de l’enregistrement actuel. Entrez le nom du champ de la source de données pour la métrique Pulse.</td></tr><tr><td>Valeur de filtre dynamique Salesforce</td><td>Utilisé pour le filtrage dynamique à l’aide d’un champ spécifique de l’enregistrement actuel. Sélectionnez le champ correspondant dans l’enregistrement Salesforce.</td></tr></tbody></table>

## Résolution des problèmes du composant Pulse Tableau

Dans la page contenant le composant Web Lightning Tableau Pulse, sélectionnez l’icône d’engrenage, puis sélectionnez Modifier la page.

1. Cliquez sur le composant Web Lightning Tableau Pulse pour ouvrir l’éditeur de propriétés.
2. Vérifiez que le champ **URL Tableau Pulse** contient une URL valide pour une page ou une métrique Tableau Pulse.
3. Vérifiez que le champ **ID du site** est renseigné avec l’ID du site Tableau. Pour trouver l’ID du site, ouvrez la boîte de dialogue Partager du classeur ou la vue depuis le site Tableau.

Pour accéder à des informations supplémentaires et au dépannage du composant Web Lightning LWC et de l’authentification transparente, consultez [Configuration des composants Web Lightning Tableau](https://help.tableau.com/current/online/fr-fr/lwc_seamless_auth.htm).