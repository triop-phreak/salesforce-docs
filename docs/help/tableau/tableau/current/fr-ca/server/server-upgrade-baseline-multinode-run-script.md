---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e25e68e261330f2f5c9f4b0d9e7c83fcb11b510fcf0486795093a6b4d13f8433
title: Mise à niveau multi-nœuds -- Exécuter le script de mise à niveau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb653cf1e850305009c2ce80decf03c8d15c9dbcbcc1157008c372e8017b52d9
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[Passer au contenu principal](#main-content)

# Mise à niveau multi-nœuds -- Exécuter le script de mise à niveau

**Remarque importante :** Pour les environnements utilisant l’authentification Active Directory, le compte exécutant le script de mise à niveau doit être un utilisateur de domaine. Cet utilisateur doit également être membre du groupe d’administrateurs locaux sur le nœud initial. L’exécution du script avec un compte local n’appartenant pas au domaine entraîne une erreur de communication avec Active Directory.

## Exécuter un script de mise à niveau

1. Après avoir installé la nouvelle version sur _chaque nœud du groupement_, exécutez le script de mise à niveau sur le nœud initial. Si Tableau Server est en cours d’exécution, le script vous en informe et vous propose de l’arrêter. Vous devez arrêter Tableau Server pour exécuter le script de mise à niveau.
    
    Si le dernier écran du programme d’installation est encore ouvert, vous pouvez sélectionner Lancer automatiquement le script de mise à niveau. Une fenêtre de commande s’ouvrira alors pour exécuter le script. Sinon, vous pouvez exécuter le script directement depuis une invite de commande.
    
    **Remarque :** Si le script de mise à niveau échoue, les détails de l’échec s’affichent dans la fenêtre de commande et vous pouvez réexécuter le script pour essayer d’exécuter à nouveau la mise à niveau. Le script redémarre au point où il a échoué. Cette méthode permet de gagner du temps et constitue une première étape utile si votre mise à niveau échoue. Pour plus d’informations, consultez [Échec de la mise à niveau](https://help.tableau.com/current/server/fr-ca/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting).
    
    - Pour exécuter le script de mise à niveau depuis le programme d’installation :
        
        1. Sélectionnez Lancer automatiquement le script de mise à niveau et cliquez sur OK :
            
            ![Une boîte de dialogue indiquant que la mise à niveau de Tableau Server est toujours en cours.](/tableau/current/fr-ca/server/fr-ca/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. Une fenêtre de commande s’ouvre pour vous permettre d’exécuter le script. Étant donné que vous êtes connecté en tant qu’utilisateur avec des droits d’administrateur local, le script s’exécutera en utilisant vos informations d’identification. Si vous y êtes invité, entrez votre mot de passe.
        
        Cliquez sur OK pour fermer la boîte de dialogue du programme d’installation. Si vous avez désactivé l’option de lancement automatique du script de mise à niveau, vous devrez exécuter le script manuellement, depuis la ligne de commande.
    - Pour exécuter le script de mise à niveau depuis une invite de commande :
        
        1. Ouvrez une invite de commande en tant qu’administrateur.
            
            Vous devez ouvrir un nouveau volet de commande car le programme d’installation met à jour le chemin d’accès à la nouvelle installation.
        2. Accédez au répertoire de scripts de la nouvelle version que vous venez d’installer.
            
            Par défaut :
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. Exécutez le script de mise à niveau :
            
            `upgrade-tsm`
            
            Étant donné que vous êtes connecté en tant qu’utilisateur avec des droits d’administrateur local, le script s’exécutera en utilisant vos informations d’identification. Si vous y êtes invité, entrez votre mot de passe. Vous pouvez spécifier un nom d’utilisateur et un mot de passe différents à l’aide des options `--username` et `--password`.
            
            Pour voir toutes les options disponibles pour le script upgrade-tsm, utilisez l’option `-h` :
            
            `upgrade-tsm -h`
        
        L’exécution du script de mise à niveau demandera un certain temps.
2. Une fois le script de mise à niveau terminé, démarrez Tableau Server. Vous pouvez le faire depuis l’interface utilisateur Web TSM ou depuis une invite de commande :
    
    - Dans TSM, cliquez sur Tableau Server est arrêté, puis Démarrer Tableau Server :
        
        ![Menu déroulant avec l’option Démarrer Tableau Server sélectionnée.](/tableau/current/fr-ca/server/fr-ca/Img/tsm-ui-start-server.png)
    - À l’invite de commande :
        
        1. Ouvrez une nouvelle invite de commande en tant qu’administrateur.
        2. Entrez cette commande :
            
            `tsm start`

Poursuivez avec la section [Vérifier la mise à niveau de Tableau Server](https://help.tableau.com/current/server/fr-ca/server-upgrade-baseline-verify-ug.htm).