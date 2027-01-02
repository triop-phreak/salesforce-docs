---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4299f401409af333baaf1413cadafae9e7367d552895813a25d43892ff1fa9f4
title: Configurer un composant Web Lightning pour Tableau Pulse
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/lwc_tableau_pulse.md
canonical_url: https://help.tableau.com/current/online/fr-ca/lwc_tableau_pulse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0020b56bad0d68f6e568f3366aceacd73b34e593e9486bef0072de1cd6229271
description: Configure a Tableau Pulse Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Configurer un composant Web Lightning pour Tableau Pulse

Le composant Web Lightning pour Tableau Pulse (LWC) permet aux clients Salesforce de glisser-déposer les métriques Tableau Pulse intégrées de Tableau Cloud vers les pages Salesforce Lightning. Le composant Web Lightning pour Tableau Pulse prend en charge l’intégration dans les pages d’application, d’accueil et d’enregistrement, ainsi que dans Experience Cloud et la barre d’outils de Salesforce.

Pour obtenir des instructions sur l’activation d’un LWC pour Tableau, l’ajout d’une URL de confiance, la configuration d’une authentification transparente et du mappage d’hôte, ainsi que l’ajout d’un composant à une page Lightning, consultez [Configurer des composants Web Lightning pour Tableau](https://help.tableau.com/current/online/fr-ca/lwc_seamless_auth.htm).

Lorsque vous avez ajouté un LWC pour Tableau Pulse à votre page Lightning, configurez les champs du composant.

Champ du composantDescription<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Champ du composant</strong></td><td><strong>Description</strong></td></tr><tr><td>URL de Tableau Pulse</td><td>Ce champ est obligatoire. Saisissez l’URL de la page ou de la métrique Tableau Pulse que vous souhaitez intégrer.</td></tr><tr><td>ID de site</td><td>Ce champ est requis pour une authentification transparente si aucun mappage d’hôte n’est spécifié pour l’URL utilisée dans le champ <strong>URL Tableau Pulse</strong>. S’il existe un mappage d’hôte pour le site Tableau, le contenu de ce champ est ignoré.</td></tr><tr><td>Hauteur</td><td>Hauteur en pixels. Lorsque la valeur par défaut est 0, la hauteur s’ajuste automatiquement en fonction de la mise en page sélectionnée.</td></tr><tr><td>Disposition</td><td>Détermine la taille et le niveau de détail affichés. Choisissez entre Full, Compact ou Mini.</td></tr><tr><td>Noms des définitions de fonctions d’attribut utilisateur (UAF)</td><td><p><strong>Pages d’application, d’accueil et d’enregistrement</strong></p><p>Sélectionnez parmi les définitions de revendications d’UAF configurées dans les paramètres Définition des revendications d’UAF de Tableau.</p><p>Pour ajouter une définition&nbsp;:</p><ol><li value="1"><p>Sélectionnez <span class="uicontrol">Sélectionner…</span>.</p></li><li value="2"><p>Utilisez les flèches pour déplacer les définitions disponibles vers le champ <span class="uicontrol">Sélectionné</span>.</p></li><li value="3"><p>Sélectionnez <span class="uicontrol">OK</span>.</p></li></ol><p><strong>Pages Experience Cloud et barre d’outils Salesforce</strong></p><p>Entrez une liste de valeurs séparées par des virgules de noms de définitions de revendications d’UAF. Pour copier les noms de définition, dans l’application Salesforce, accédez à la page de configuration<span class="uicontrol"> Définition de revendications d’UAF de Tableau</span> et sélectionnez <span class="uicontrol">Copier</span>.</p></td></tr><tr><td>Mode débogage</td><td>Cochez la case pour activer le mode débogage.</td></tr><tr><td>Bouton Forcer l’actualisation</td><td>Lors du dépannage, vous pouvez cocher cette case pour actualiser uniquement ce composant au lieu d’actualiser l’intégralité de la page Générateur d’application Lightning ou tous les composants de la page Lightning.</td></tr><tr><td>Définir la visibilité des composants&nbsp;: filtres</td><td><p>Créez des filtres pour savoir quand afficher le composant. Par exemple, vous pouvez filtrer en fonction d’un utilisateur en particulier, d’autorisations spécifiques ou du facteur de forme d’un appareil.</p><p>Pour ajouter un filtre&nbsp;:</p><ol><li value="1">Sélectionnez <span class="uicontrol">Ajouter une filtre</span>.</li><li value="2">Choissez <span class="uicontrol">Sélectionner </span>pour choisir un champ à partir duquel effectuer le filtre.</li><li value="3">Complétez votre sélection, puis sélectionnez <span class="uicontrol">Fait</span>.</li><li value="4">Sélectionnez <span class="uicontrol">Terminé</span> pour enregistrer votre filtre.</li></ol><p><strong>Important</strong>&nbsp;: Vous devez entrer les noms de champs tels qu’ils sont définis dans la source de données. Par exemple, si la source de données est en anglais, mais ses champs sont traduits en japonais pour un utilisateur, ce dernier doit entrer le nom du champ original en anglais.</p></td></tr><tr><td>Filtres statiques</td><td>Ajoutez des filtres statiques à la métrique Tableau Pulse (par exemple, Région=Nord).</td></tr></tbody></table>

### Champs disponibles uniquement sur les pages d’enregistrement

Les champs suivants permettent de filtrer dynamiquement selon un maximum de deux champs. Par exemple, vous pouvez filtrer par « ID de compte » en cochant la case, et par « État/Province » en utilisant les filtres avancés.

Champ du composantDescription

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Champ du composant</strong></td><td><strong>Description</strong></td></tr><tr><td>Filtre par identifiant d’enregistrement</td><td>Utilisé pour le filtrage dynamique de la vue à l’aide de l’ID d’enregistrement. Le nom du champ dans la source de données de la métrique Pulse doit correspondre au format «&nbsp;ID de type d’enregistrement&nbsp;» et est sensible à la casse. Par exemple, si la page Lightning concerne les enregistrements de compte, le champ de la métrique Pulse doit être nommé «&nbsp;ID de compte&nbsp;».</td></tr><tr><td>Nom du filtre dynamique Tableau</td><td>Utilisé pour le filtrage dynamique à l’aide d’un champ spécifique de l’enregistrement actuel. Entrez le nom du champ dans la source de données pour la métrique Pulse.</td></tr><tr><td>Valeur de filtre dynamique Salesforce</td><td>Utilisé pour le filtrage dynamique à l’aide d’un champ spécifique de l’enregistrement actuel. Sélectionnez le champ correspondant dans l’enregistrement Salesforce.</td></tr></tbody></table>

## Dépannage pour les composants Tableau Pulse

Sur la page qui contient le composant Web Lightning pour Tableau Pulse, sélectionnez l’icône d’engrenage, puis sélectionnez Modifier la page.

1. Cliquez sur le composant Web Lightning pour Tableau Pulse afin d’ouvrir l’éditeur de propriétés.
2. Confirmez que le champ **URL de Tableau Pulse** contient une URL valide pour une page ou une métrique Tableau Pulse.
3. Vérifiez que le champ **ID de site** est renseigné avec l’ID de site du site Tableau. Pour trouver l’ID de site, ouvrez la boîte de dialogue Partager du classeur ou de la vue depuis le site Tableau.

Pour d’autres informations sur le LWC pour Tableau, l’authentification transparente et le dépannage, consultez [Configurer des composants Web Lightning pour Tableau](https://help.tableau.com/current/online/fr-ca/lwc_seamless_auth.htm) .