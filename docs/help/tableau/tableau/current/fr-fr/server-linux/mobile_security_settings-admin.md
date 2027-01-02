---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32f0da49e55fa4120a1e82fd1c6ccd99a26ea75bcdabef67c740349d1ced5960
title: Paramètres de sécurité de l’application Tableau Mobile
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/mobile_security_settings-admin.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/mobile_security_settings-admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8ddad3d8a516e7c561a6bb6b784c2287065b8fa8a9bc6bdc66dd544b6c96e76
description: Configure Tableau Mobile app security settings for a Tableau Cloud site.
---
[Passer au contenu principal](#main-content)

# Paramètres de sécurité de l’application Tableau Mobile

Ajustez les stratégies de sécurité de Tableau Server pour l’application Tableau Mobile. Ces stratégies permettent de sécuriser vos données en vérifiant si les appareils mobiles sont compromis et en limitant certaines interactions avec l’application Tableau Mobile.

Les stratégies s’appliquent uniquement à la version standard de Tableau Mobile, et non aux versions MAM de l’application. Si vous avez déployé une application MAM, utilisez les spécifiques à Tableau Mobile, en plus des paramètres de votre système MAM, pour sécuriser l’application.

## Paramètres de sécurité

Configurez les paramètres de sécurité pour Tableau Mobile dans la page des paramètres du site pour Tableau Server ou à l’aide de l’API REST. Pour plus d’informations sur l’API REST, consultez [Référence de l’API REST](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_mobile_settings.htm) dans l’aide de l’API REST.

Accédez à la page Paramètres du site :

1. Connectez-vous au site Tableau Server en tant qu’administrateur.
2. Dans le panneau de navigation, cliquez sur Paramètres.
3. Sélectionnez l’onglet Mobile.

À compter de , les paramètres Server 2023.1 liés à la sécurité des appareils mobiles sont disponibles.

Ces paramètres incluent la détection des conditions suivantes :

- Détection de jailbreak
    
    Ce paramètre est activé par défaut au niveau Critique et détecte si l’application s’exécute sur un appareil jailbreaké ou rooté.
- Détection de logiciels malveillants (appareils Android uniquement)
    
    Ce paramètre est activé par défaut au niveau Critique et détecte si l’appareil contient des logiciels malveillants.
    
    > [!IMPORTANT]
    > 
    > En septembre 2025, Tableau Mobile a cessé de prendre en charge le paramètre de détection des programmes malveillants. Ce paramètre a été supprimé de la page des paramètres de Tableau Cloud en septembre 2025 et de Tableau Server version 2025.2.3. La configuration de ce paramètre dans des versions antérieures de Tableau Server n’a aucun effet sur l’application Tableau Mobile.
- Nombre maximum de jours hors ligne sans actualisation de la politique
    
    Ce paramètre est activé par défaut sur le niveau Critique avec un maximum par défaut de 14 jours. Il détermine si l’application peut être utilisée sur un appareil qui a été hors ligne (et donc sans actualisation de politique) plus longtemps que le maximum configuré.
- Empêcher le débogage
    
    Ce paramètre est activé par défaut et ne peut pas être désactivé. Il détecte si le périphérique est associé à un débogueur.
- Partage d’écran et captures d’écran (appareils Android uniquement)
    
    Ce paramètre est activé par défaut et détermine si un utilisateur de l’application Tableau Mobile peut partager des captures d’écran ou utiliser le partage d’écran avec l’application.

Vous pouvez modifier le niveau de gravité du paramètre Détection de jailbreak :

- **Avertissement** : appliquez la stratégie et, en cas d’échec, affichez un message de blocage pouvant être ignoré.
- **Erreur** : appliquez la stratégie et si elle échoue, affichez un message de blocage jusqu’à ce que le problème soit résolu.
- **Critique** : appliquez la stratégie et si elle échoue, affichez un message de blocage. L’application décide alors comment gérer la déconnexion/la suppression de session via les fournisseurs. Il s’agit du paramètre par défaut.