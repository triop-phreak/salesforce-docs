---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a946212f241b86c59fe128f5e7e561683058e9e4784bb97c13feff141c0e296
title: Configurer un composant Web Lightning pour les vues Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/lwc_tableau_view.md
canonical_url: https://help.tableau.com/current/online/fr-ca/lwc_tableau_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8dd3f4ef302f9cc9eaf4f8b673a4b0588a32d62d66d17216dff0f38190130693
description: Configure a Tableau View Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Configurer un composant Web Lightning pour les vues Tableau

Le composant Web Lightning (LWC) pour les vues Tableau permet aux clients de Salesforce de glisser-déposer des vues Tableau intégrées depuis Tableau Cloud ou Tableau Server vers des pages Salesforce Lightning. Le composant Web Lightning pour les vues Tableau prend en charge l’intégration dans les pages d’application, d’accueil et d’enregistrement, ainsi que dans les pages d’Experience Cloud.

Pour obtenir des instructions sur l’activation d’un LWC pour Tableau, l’ajout d’une URL de confiance, la configuration d’une authentification transparente et du mappage d’hôte, ainsi que l’ajout d’un composant à une page Lightning, consultez [Configurer des composants Web Lightning pour Tableau](https://help.tableau.com/current/online/fr-ca/lwc_seamless_auth.htm).

Lorsque vous avez ajouté un LWC pour une vue Tableau à votre page Lightning, configurez les champs du composant.

Champ du composantDescription<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Champ du composant</strong></td><td><strong>Description</strong></td></tr><tr><td>URL de la vue Tableau</td><td><p>Ce champ est obligatoire. Saisissez l’URL de la vue Tableau que vous souhaitez intégrer.</p><p>Pour trouver l’URL, ouvrez un nouvel onglet et recherchez la vue Tableau que vous souhaitez intégrer. Sélectionnez <span class="uicontrol">Partager</span>, puis sélectionnez <span class="uicontrol">Copier le lien</span>.</p><p><strong>Remarque&nbsp;: </strong>L’URL doit correspondre à une vue et non à un classeur.</p></td></tr><tr><td>Activer l’authentification unique</td><td>Si vous utilisez une authentification par jeton, cette case doit obligatoirement être cochée.</td></tr><tr><td>ID de site</td><td>Ce champ est requis pour une authentification transparente lorsqu’aucun mappage d’hôte n’est spécifié pour l’URL utilisée dans le champ <span class="uicontrol">Vue Tableau</span>. S’il existe un mappage d’hôte pour le site Tableau, le contenu de ce champ est ignoré.</td></tr><tr><td>Afficher les onglets</td><td>Cochez la case si vous souhaitez afficher les onglets.</td></tr><tr><td>Afficher la barre d’outils</td><td>Cochez la case si vous souhaitez afficher la barre d.outils.</td></tr><tr><td>Hauteur</td><td>Hauteur en pixels.</td></tr><tr><td>Paramètres de requête personnalisés</td><td>Permet d’ajouter des paramètres personnalisés et de filtrer la vue de manière statique. Utilisez le format NomDeChamp=ValeurDuChamp (par exemple, Fabricant=3M ou Région= Nord).</td></tr><tr><td>Noms des définitions de fonctions d’attribut utilisateur (UAF)</td><td><strong>Pages d’application, d’accueil et d’enregistrement</strong><p>Sélectionnez parmi les définitions de revendications d’UAF configurées dans les paramètres Définition des revendications d’UAF de Tableau.</p><p>Pour ajouter une définition&nbsp;:</p><ol><li value="1"><p>Sélectionnez <span class="uicontrol">Sélectionner…</span>.</p></li><li value="2"><p>Utilisez les flèches pour déplacer les définitions disponibles vers le champ <span class="uicontrol">Sélectionné</span>.</p></li><li value="3"><p>Sélectionnez <span class="uicontrol">OK</span>.</p></li></ol><p><strong>Pages d’Experience Cloud</strong></p><p>Entrez une liste de valeurs séparées par des virgules de noms de définitions de revendications d’UAF. Pour copier les noms de définition, dans l’application Salesforce, accédez à la page de configuration<span class="uicontrol"> Définition de revendications d’UAF de Tableau</span> et sélectionnez <span class="uicontrol">Copier</span>.</p></td></tr><tr><td>Mode débogage</td><td>Cochez la case pour activer le mode débogage.</td></tr><tr><td>Bouton Forcer l’actualisation</td><td>Lors du dépannage, vous pouvez cocher cette case pour actualiser uniquement ce composant au lieu d’actualiser l’intégralité de la page Générateur d’application Lightning ou tous les composants de la page Lightning.</td></tr><tr><td>Définir la visibilité des composants&nbsp;: filtres</td><td><p>Créez des filtres pour savoir quand afficher le composant. Par exemple, vous pouvez filtrer en fonction d’un utilisateur en particulier, d’autorisations spécifiques ou du facteur de forme d’un appareil.</p><p>Pour ajouter un filtre&nbsp;:</p><ol><li value="1">Sélectionnez <span class="uicontrol">Ajouter une filtre</span>.</li><li value="2">Choissez <span class="uicontrol">Sélectionner</span> pour choisir un champ à partir duquel effectuer le filtre.</li><li value="3">Complétez votre sélection, puis sélectionnez <span class="uicontrol">Fait</span>.</li><li value="4">Sélectionnez <span class="uicontrol">Terminé</span> pour enregistrer votre filtre.</li></ol><p><strong>Important</strong>&nbsp;: Vous devez entrer les noms de champs tels qu’ils sont définis dans la source de données. Par exemple, si la source de données est en anglais, mais ses champs sont traduits en japonais pour un utilisateur, ce dernier doit entrer le nom du champ original en anglais.</p></td></tr></tbody></table>

### Champs disponibles uniquement sur les pages d’enregistrement

Les champs suivants permettent de filtrer dynamiquement selon un maximum de deux champs. Par exemple, vous pouvez filtrer par « ID de compte » en cochant la case, et par « État/Province » en utilisant les filtres avancés.

Champ du composantDescription

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Champ du composant</strong></td><td><strong>Description</strong></td></tr><tr><td>Filtre par identifiant d’enregistrement</td><td>Utilisé pour le filtrage dynamique de la vue à l’aide de l’ID d’enregistrement. Le nom du champ dans la source de données de la vue doit correspondre au format «&nbsp;ID de type d’enregistrement&nbsp;» et est sensible à la casse. Par exemple, si la page Lightning concerne les enregistrements de compte, le champ de la vue doit être nommé «&nbsp;ID de compte&nbsp;».</td></tr><tr><td>Nom du filtre dynamique Tableau</td><td>Utilisé pour le filtrage dynamique à l’aide d’un champ spécifique de l’enregistrement actuel. Entrez le nom du champ dans la source de données pour la vue.</td></tr><tr><td>Valeur de filtre dynamique Salesforce</td><td>Utilisé pour le filtrage dynamique à l’aide d’un champ spécifique de l’enregistrement actuel. Sélectionnez le champ correspondant dans l’enregistrement Salesforce.</td></tr></tbody></table>

## Dépannage pour le composant pour les vues Tableau

Sur la page qui contient le composant Web Lightning pour les vues Tableau, sélectionnez l’icône d’engrenage, puis sélectionnez Modifier la page.

1. Cliquez sur le composant Web Lightning pour les vues Tableau pour ouvrir l’éditeur de propriétés.
2. Confirmez que le champ **URL de la vue Tableau** contient une URL valide pour une vue Tableau (et non un classeur). Ouvrez la boîte de dialogue Partager d’une vue Tableau, puis choisissez Copier le lien.
3. Cochez la case Activer l’authentification unique.
4. Vérifiez le champ ID de site si aucun mappage d’hôte n’a été enregistré pour ce site. **Remarque** : Le champ ID de site est ignoré si un mappage d’hôte est défini pour le site.

- Pour Tableau Cloud, saisissez l’ID de site copié à partir de la boîte de dialogue Partager une vue Tableau intégrée dans le champ qui apparaît.
- Pour Tableau Server, le champ doit être vide.

Pour d’autres informations sur le LWC pour Tableau, l’authentification transparente et le dépannage, consultez [Configurer des composants Web Lightning pour Tableau](https://help.tableau.com/current/online/fr-ca/lwc_seamless_auth.htm) .