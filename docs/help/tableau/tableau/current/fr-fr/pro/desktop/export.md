---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 071e026bd0ea05484e3fe5170dc29985a9a2c00a8ccaf80b8123a68976afd7e7
title: Télécharger des vues et des classeurs
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/export.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac80220503fd612112beaf0f842e1733e60af87fbc55bfff8a3500e82812a1c1
description: Download views and workbooks as an image, PDF, CSV, PowerPoint, and other formats on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Télécharger des vues et des classeurs

**Remarque :** pour créer un lien vers des vues dans d’autres formats plutôt que de les télécharger, consultez plutôt [Créer un lien vers le fichier PNG, PDF ou CSV d’une vue](https://help.tableau.com/current/pro/desktop/fr-fr/link_view.htm).Ou, si vous utilisez Tableau Desktop, consultez [Exporter des vues](https://help.tableau.com/current/pro/desktop/fr-fr/save_export_image.htm) et [Exporter des données](https://help.tableau.com/current/pro/desktop/fr-fr/save_export_data.htm).

1. En haut d’une vue dans Tableau Cloud ou Tableau Server, cliquez sur Télécharger.Sinon, cliquez sur le bouton de téléchargement ![Icône de téléchargement, représentée par un rectangle avec une flèche orientée vers le bas.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/download_icon.png) dès qu’il apparaît sur la page.
    
    ![Icône de téléchargement avec possibilité de choisir un format de téléchargement.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/export1_92.png)
2. Sélectionnez un format de téléchargement :
    
    **Remarque :** les formats de téléchargement à votre disposition dépendent des autorisations accordées par les administrateurs de sites ou propriétaires de contenu Tableau.
    
    ![Menu contextuel de téléchargement avec mise en surbrillance de l’option de téléchargement de fichier PowerPoint.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/export_pp_online2.png)
    
    - **Image** : télécharge une image de la vue au format .png.Tous les filtres, paramètres ou sélections actuellement appliqués dans Tableau sont reflétés dans l’image téléchargée.Pour les vues qui incluent des extensions ou des objets Pulse, consultez [Exportation de vues avec des extensions et des objets Pulse](#Exportin).
    - **Données** : ouvre un nouvel onglet dans la fenêtre de navigateur et affiche les données de la vue sous forme résumée et détaillée.Vous pouvez ensuite télécharger les données sous forme de fichier séparé par une virgule (.csv).
        
        Lors d’un téléchargement depuis un tableau de bord, cliquez d’abord sur la feuille spécifique contenant les données souhaitées.
    - **Tableau croisé** : ouvre une fenêtre de dialogue pour la sélection des options de téléchargement.Si vous affichez un tableau de bord, sélectionnez une feuille dans le tableau de bord à télécharger.Sous Sélectionner le format, sélectionnez .csv ou Microsoft Excel .xlsx.
        
        Pour les tableaux de bord, toutes les feuilles seront répertoriées, y compris les feuilles masquées.
        
        Tous les filtres, paramètres ou sélections actuellement appliqués dans Tableau sont reflétés dans le tableau croisé téléchargé.
    - **PDF** : ouvre une fenêtre de dialogue pour sélectionner les options de téléchargement.Sous **Inclure**, sélectionnez la partie du classeur que vous souhaitez télécharger.Sélectionnez cette vue, des feuilles spécifiques d’un classeur ou un tableau de bord, ou sélectionnez tout.Sélectionnez Mise à l’échelle pour contrôler l’apparence de l’image dans le PDF.Sélectionnez le format et l’orientation du papier.
        
        Si vous téléchargez un tableau de bord au format PDF, les objets de page Web ne sont pas inclus.
    - **PowerPoint** : télécharge les feuilles sélectionnées sous forme d’images sur des diapositives individuelles dans une présentation PowerPoint.Pour les vues sans onglets, vous ne pouvez sélectionner que le contenu actuellement visible.Vous pouvez toutefois sélectionner les feuilles masquées visibles dans un tableau de bord en choisissant Feuilles spécifiques de ce classeur.Si vous sélectionnez une feuille d’histoire, tous les plans du reportage sont exportés sous forme de diapositives séparées.
        
        Tous les filtres, paramètres ou sélections actuellement appliqués dans Tableau sont reflétés dans la présentation exportée.Le fichier PowerPoint généré comprend une diapositive-titre avec le nom de votre classeur et la date à laquelle le fichier a été généré.Le titre est un lien hypertexte qui ouvre le classeur dans Tableau Cloud ou Tableau Server.
    - **Classeur Tableau** : télécharge un classeur que vous pouvez ouvrir avec Tableau Desktop.(Vous pouvez sinon sélectionner Serveur > Ouvrir un classeur dans Tableau Desktop.)
        
        Vous avez la possibilité de télécharger le classeur sur différentes versions de Tableau ou de garder le classeur à sa version actuelle.Par exemple, si vous avez besoin d’ouvrir le classeur dans Tableau Desktop2022.2, sélectionnez Tableau 2022.2.Pour des informations sur la compatibilité des versions, consultez [Rendre les classeurs compatibles avec les versions plus anciennes](https://help.tableau.com/current/pro/desktop/fr-fr/publish_version_compatibility.htm).
        
        Lors du téléchargement de classeurs et de vues, le contenu du fichier .twb ou .twbx est stocké en texte simple.Toutes les données, y compris les valeurs de filtre qui peuvent donner des indices sémantiques sur les données, seront lisibles par toute personne qui ouvre le fichier.

## Exportation de vues avec des extensions et des objets Pulse

À partir de Tableau version 2026.1, les exportations d’images dans Tableau Cloud prennent en charge les extensions de visualisation, les extensions de tableau de bord et les objets de tableau de bord Pulse pour les téléchargements d’images, les abonnements et les exportations via l’API REST.Les exportations de fichiers PDF et PowerPoint ne prennent pas en charge ces objets et peuvent apparaître vides.

### Contenu exporté

- **Tableau Cloud :** seuls les extensions Tableau approuvées et les objets Pulse sont inclus dans les exportations.Il n’y a pas de rendu pour les extensions réseau.
- **Tableau Server :** les exportations incluent le contenu accessible via le service d’instantané de contenu Web dans le cadre des stratégies réseau de votre organisation, y compris les extensions réseau, les objets Page Web et les objets Image Web.Les objets Pulse ne sont pas pris en charge.
- Tableau Desktop : les exportations d’images prennent en charge les extensions de tableau de bord, mais pas les extensions de visualisation.

### État du rendu et création

- Les exportations reflètent l’état publié ou une vue personnalisée enregistrée.Les sélections manuelles ou les surlignages temporaires ne sont pas conservés.
- Dans la création Web, vous devez enregistrer le classeur pour que ces objets apparaissent dans un téléchargement.

### Améliorations apportées à l’exportation d’images pour Tableau Server

À partir de Tableau version 2026.3.1, Tableau Server inclut le service d’instantané de contenu Web pour les exportations d’images de vues incluant un contenu avec rendu Web, à la fois sur Windows et Linux.

- **Fonctionnement :** lorsqu’une vue inclit un contenu avec rendu Web que l’exportation héritée ne peut pas capturer, le service charge la vue avec un client serveur et génère un instantané (PNG).
- **Limites du réseau :** dans Tableau Server, le service respecte les stratégies réseau et les paramètres de pare-feu de votre organisation.
- **Contrôles TSM :** une instance s’exécute par défaut.Vous pouvez effectuer une mise à l’échelle sur plusieurs nœuds ou désactiver le service pour utiliser uniquement les anciennes exportations.

**Remarque :** le téléchargement de quantités extrêmement importantes de données peut affecter les performances du serveur et ne pas aboutir complètement.Vérifiez la sortie lors de l’exécution de tâches d’exportation en bloc ou de la génération d’exportations à partir de vues complexes.