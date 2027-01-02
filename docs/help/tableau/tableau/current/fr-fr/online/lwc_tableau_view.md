---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31c2a9347bb09297b6281fbc71c7e2ee2658b9ec77794634f3668685b482e957
title: Configurer un composant Web Lightning pour les vues Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/lwc_tableau_view.md
canonical_url: https://help.tableau.com/current/online/fr-fr/lwc_tableau_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72ac0fe07c73d9e7b251a9dd978995841684459a7e97ccb2b7785c93f956db58
description: Configure a Tableau View Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Configurer un composant Web Lightning pour les vues Tableau

Le composant Web Lightning (LWC) pour les vues Tableau permet aux clients Salesforce de glisser-déposer des vues Tableau intégrées depuis Tableau Cloud ou Tableau Server vers des pages Salesforce Lightning. Le composant Web Lightning pour les vues Tableau prend en charge l’intégration sur les pages d’application, d’accueil et d’enregistrements, ainsi que sur les pages Experience Cloud.

Pour savoir comment activer un composant Web Lightning Tableau, ajouter une URL de confiance, configurer l’authentification transparente et le mappage d’hôtes, et ajouter un composant à une page Lightning, consultez [Configuration des composants Web Lightning Tableau](https://help.tableau.com/current/online/fr-fr/lwc_seamless_auth.htm).

Après avoir ajouté un composant Web Lightning pour les vues Tableau à votre page Lightning, configurez les champs du composant.

Champ de composantDescription<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Champ de composant</strong></td><td><strong>Description</strong></td></tr><tr><td>URL de la vue Tableau</td><td><p>Ce champ est obligatoire. Entrez l’URL de la vue Tableau à laquelle vous souhaitez vous connecter.</p><p>Pour trouver l’URL, ouvrez un nouvel onglet et trouvez la vue Tableau que vous souhaitez intégrer. Sélectionnez <span class="uicontrol">Partager le lien</span>, puis sélectionnez <span class="uicontrol">Copier le lien</span>.</p><p><strong>Remarque&nbsp;:</strong> l’URL doit concerner une vue et non un classeur.</p></td></tr><tr><td>Activer l’authentification unique (SSO)</td><td>Il est obligatoire de cocher cette case si vous utilisez l’authentification basée sur des jetons.</td></tr><tr><td>ID pour le site</td><td>Ce champ est requis pour une authentification transparente si aucun mappage d’hôtes n’est spécifié pour l’URL utilisée dans le champ <span class="uicontrol">Vue Tableau</span>. S’il existe un mappage d’hôtes pour le site Tableau, le contenu de ce champ est ignoré.</td></tr><tr><td>Afficher les onglets</td><td>Cochez cette case si vous souhaitez afficher les onglets.</td></tr><tr><td>Afficher la barre d’outils</td><td>Cochez cette case si vous souhaitez afficher la barre d’outils.</td></tr><tr><td>Hauteur</td><td>Hauteur en pixels.</td></tr><tr><td>Paramètres de requête personnalisés</td><td>Permet d’ajouter des paramètres personnalisés et de filtrer la vue de manière statique. À entrer sous la forme FieldName=FieldValue (par exemple, Manufacturer=3M ou Region=North).</td></tr><tr><td>Nom des définitions UAF</td><td><strong>Pages Application, Accueil et Enregistrements</strong><p>Sélectionnez parmi les définitions de revendication UAF configurées dans les paramètres de définition de revendication UAF de Tableau.</p><p>Pour ajouter une définition&nbsp;:</p><ol><li value="1"><p>Sélectionnez <span class="uicontrol">Sélectionner…</span>.</p></li><li value="2"><p>Utilisez les flèches pour déplacer les définitions disponibles vers le champ <span class="uicontrol">Sélectionné</span>.</p></li><li value="3"><p>Sélectionnez <span class="uicontrol">OK</span>.</p></li></ol><p><strong>Pages Experience Cloud</strong></p><p>Saisissez une liste séparée par des virgules de noms de définitions de revendication UAF. Pour copier les noms des définitions, depuis l’application Salesforce, accédez à la page de configuration <span class="uicontrol">Définition des revendications Tableau UAF</span> et sélectionnez <span class="uicontrol">Copier</span>.</p></td></tr><tr><td>Mode débogage</td><td>Cochez la case pour activer le mode débogage.</td></tr><tr><td>Activer/désactiver l’option Forcer l’actualisation</td><td>Lors de la résolution de problèmes, vous pouvez activer cette case à cocher pour actualiser uniquement ce composant au lieu d’actualiser l’intégralité de la page Générateur d’application Lightning ou tous les composants de la page Lightning.</td></tr><tr><td>Définir la visibilité des composants&nbsp;: Filtres</td><td><p>Créez des filtres pour définir quand afficher le composant. Par exemple, vous pouvez filtrer sur un utilisateur spécifique, des autorisations ou un facteur de forme de périphérique.</p><p>Pour ajouter un filtre&nbsp;:</p><ol><li value="1">Sélectionnez <span class="uicontrol">Ajouter une Filtre</span>.</li><li value="2">Choisissez <span class="uicontrol">Sélectionner </span>pour choisir un champ auquel appliquer un filtre.</li><li value="3">Complétez votre sélection, puis sélectionnez <span class="uicontrol">Terminé</span>.</li><li value="4">Cliquez sur <span class="uicontrol">Terminé</span> pour enregistrer votre filtre.</li></ol><p><strong>Important</strong>&nbsp;: vous devez saisir les noms de champs tels qu’ils sont définis dans la source de données. Par exemple, si la source de données est en anglais, mais que les champs de la source de données ont été traduits en japonais pour un utilisateur, l’utilisateur doit saisir le nom du champ anglais d’origine.</p></td></tr></tbody></table>

### Champs disponibles uniquement sur les pages d’enregistrement

Les champs suivants permettent de filtrer dynamiquement jusqu’à deux champs. Par exemple, vous pouvez filtrer sur « ID de compte » en utilisant la case à cocher et « État/Province » avec les filtres avancés.

Champ de composantDescription

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Champ de composant</strong></td><td><strong>Description</strong></td></tr><tr><td>Filtrer sur l’ID d’enregistrement</td><td>Utilisé pour le filtrage dynamique de la vue à l’aide de l’ID d’enregistrement. Le nom du champ dans la source de données de la vue doit correspondre au format «&nbsp;ID de type d’enregistrement&nbsp;» et est sensible à la casse. Par exemple, si la page Lightning concerne les enregistrements de compte, le champ de la vue doit être nommé «&nbsp;ID de compte&nbsp;».</td></tr><tr><td>Nom du filtre dynamique Tableau</td><td>Utilisé pour le filtrage dynamique à l’aide d’un champ spécifique de l’enregistrement actuel. Entrez le nom du champ dans la source de données pour la vue.</td></tr><tr><td>Valeur de filtre dynamique Salesforce</td><td>Utilisé pour le filtrage dynamique à l’aide d’un champ spécifique de l’enregistrement actuel. Sélectionnez le champ correspondant dans l’enregistrement Salesforce.</td></tr></tbody></table>

## Résolution des problèmes du composant pour les vues Tableau

Dans la page contenant le composant Web Lightning pour les vues Tableau, sélectionnez l’icône d’engrenage, puis sélectionnez Modifier la page.

1. Cliquez sur le composant Web Lightning pour les vues Tableau afin d’ouvrir l’éditeur de propriétés.
2. Confirmez que le champ **URL de la vue Tableau** contient une URL valide pour une vue Tableau (pas un classeur). Ouvrez la boîte de dialogue Partager d’une vue Tableau, puis choisissez Copier le lien.
3. La case à cocher Activer l’authentification unique doit être sélectionnée.
4. Vérifiez le champ ID de site si aucun mappage d’hôtes n’a été enregistré pour ce site. **Remarque :** Le champ ID de site est ignoré si un mappage d’hôtes est défini pour le site.

- Pour Tableau Cloud, le champ doit être renseigné avec l’ID de site copié à partir de la boîte de dialogue Partager de la vue Tableau intégrée.
- Pour Tableau Server, le champ doit être vide.

Pour accéder à des informations supplémentaires et au dépannage du composant Web Lightning LWC et de l’authentification transparente, consultez [Configuration des composants Web Lightning Tableau](https://help.tableau.com/current/online/fr-fr/lwc_seamless_auth.htm).