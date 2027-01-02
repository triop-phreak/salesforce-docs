---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0e8a108b3955fbdb8e9721c8281e84ee5d126824a2e2720c4c64de9f093df09
title: "Exemple : Certificat SSL - Générer une clé et une demande CSR"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/ssl_cert_create.md
canonical_url: https://help.tableau.com/current/server/fr-fr/ssl_cert_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90a0fc7adbf23256e89b90957b917ee686bcc1a7bf6e3b2f098c6a4aecafbc46
description: Generate an SSL key and certificate signing request for Tableau Server.
---
[Passer au contenu principal](#main-content)

# Exemple : Certificat SSL - Générer une clé et une demande CSR

Important : cet exemple propose des conseils généraux aux professionnels informatiques maîtrisant les exigences et la configuration SSL. La procédure décrite dans cet article ne représente que l’une des nombreuses méthodes disponibles que vous pouvez utiliser pour générer les fichiers requis. Le processus décrit ici doit donc être traité comme un exemple, et non comme une recommandation.

* * *

Lorsque vous configurez Tableau Server de manière à utiliser le cryptage Secure Sockets Layer (SSL), vous avez l’assurance que l’accès au serveur est sécurisé et que les données envoyées entre Tableau Server et Tableau Desktop sont protégées.

Vous recherchez Tableau Server sur Linux ? Consultez [Exemple : Certificat SSL - Générer une clé et une demande CSR](https://help.tableau.com/current/server-linux/fr-fr/ssl_cert_create.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").

Tableau Server utilise Apache, qui inclut [OpenSSL](http://www.openssl.org/). Vous pouvez utiliser le kit d’outils OpenSSL pour générer un fichier clé et une demande de signature de certificat (CSR) qui peuvent ensuite être utilisés pour obtenir un certificat SSL signé.

Les versions 2022.1.17, 2022.3.9, 2023.1.5 à 2025.1.x de Tableau Server exécutent OpenSSL 3.1.

**Important :** à compter de la version 2025.2 (Tableau Desktop), de la version 2025.3 (Tableau Server) et de juin 2025 (Tableau Cloud), Tableau utilise OpenSSL 3.4.x et la sécurité de niveau 2.La sécurité de niveau 2 nécessite des clés de 2 048 bits ou plus.Les clés de sécurité existantes de niveau 1 ne fonctionneront plus et vous devrez générer et déployer une nouvelle paire de clés.Si vous avez généré des clés de 2 048 bits au minimum comme recommandé, aucune action n’est nécessaire.Pour plus d’informations, consultez [Générer une clé](#generate-key).

## Procédure de génération d’une clé et d’une demande CSR

Pour configurer Tableau Server de manière à ce qu’il utilise SSL, vous devez posséder un certificat SSL. Pour obtenir le certificat SSL, procédez comme suit :

1. [Définir la variable d’environnement de configuration OpenSSL (facultatif).](#Set)
2. [Générer un fichier clé](#generate-key).
3. [Créer une demande de signature de certificat (CSR)](#generate-csr).
4. [Envoyer la demande CSR à une autorité de certification pour obtenir un certificat SSL](#send-csr).
5. [Utiliser la clé et le certificat pour configurer Tableau Server de manière à utiliser SSL](#config-server).

Vous trouverez des informations supplémentaires dans la [page de FAQ sur SSL](http://httpd.apache.org/docs/2.2/ssl/ssl_faq.html#realcert) sur le site Web de l’Apache Software Foundation.

### Configurer un certificat pour plusieurs noms de domaine

Tableau Server autorise SSL pour plusieurs domaines. Pour configurer cet environnement, vous devez modifier le fichier de configuration OpenSSL, openssl.conf, et configurer un certificat SAN (Subject Alternative Name, ou nom alternatif du sujet) sur Tableau Server. Consultez [Pour les certificats SAN : modifier le fichier de configuration OpenSSL](#san-certs) ci-dessous.

### Définir la variable d’environnement de configuration OpenSSL (facultatif)

Pour éviter d’utiliser l’argument `-config` avec chaque utilisation de openssl.exe, vous pouvez utiliser la variable d’environnement `OPENSSL_CONF` pour être sûr que le fichier de configuration correct est utilisé et que toutes les modifications de configuration apportées dans les procédures suivantes décrites dans cet article génèrent les résultats attendus (par exemple, vous devez configurer la variable d’environnement de manière à ajouter un SAN à votre certificat).

Ouvrez la fenêtre d’invite de commande en tant qu’administrateur et exécutez la commande suivante :

`set OPENSSL_CONF=c:\Program Files\Tableau\Tableau Server\packages\apache.<version_code>\conf\openssl.cnf`

**Remarque** : lorsque vous définissez la variable d’environnement de configuration Open SSL, ne mettez pas le chemin d’accès du fichier entre guillemets.

### Générer une clé

Générez un fichier clé que vous utiliserez pour générer une demande de signature de certificat.

1. Ouvrez une invite de commande en tant qu’administrateur et accédez au répertoire **Apache** pour Tableau Server. Par exemple, exécutez la commande suivante :
    
    `cd C:\Program Files\Tableau\Tableau Server\packages\apache.<version_code>\bin`
2. Exécutez la commande suivante pour créer le fichier clé :
    
    `openssl.exe genrsa -out <yourcertname>.key 4096`
    
    **Remarques :**
    
    - cette commande utilise une longueur de clé de 4096 bits. Vous devriez choisir une longueur de bits d’au moins 2048 bits parce que la communication cryptée avec une longueur de bits inférieure offre moins de sécurité. Si aucune valeur n’est fournie, 512 bits est utilisé.
    - Pour créer des clés RSA PKCS#1 avec les versions 2021.3.26, 2021.4.21, 2022.1.17, 2022.3.9, 2023.1.5 et ultérieures de Tableau Server, vous devez utiliser l’option supplémentaire `-traditional` en exécutant la commande `openssl genrsa`" basée sur OpenSSL 3.1. Pour plus d’informations sur l’option, consultez [https://www.openssl.org/docs/man3.1/man1/openssl-rsa.html](https://www.openssl.org/docs/man3.1/man1/openssl-rsa.html).

### Créer une demande de signature de certificat à envoyer à une autorité de certification

Utilisez le fichier clé que vous avez créé dans la procédure ci-dessus pour générer la demande de signature de certificat (CSR). Vous envoyez la demande CSR à une autorité de certification pour obtenir un certificat signé.

**Important :** si vous souhaitez configurer un certificat SAN pour utiliser SSL pour plusieurs domaines, complétez d’abord les étapes décrites dans [Pour les certificats SAN : modifier le fichier de configuration OpenSSL](#san-certs) ci-dessous, puis revenez ici pour générer une demande CSR.

1. Exécutez la commande suivante pour créer un fichier de demande de signature de certificat (CSR) :
    
    `openssl.exe req -new -key yourcertname.key -out yourcertname.csr`
    
    Si vous n’avez pas défini la variable d’environnement de configuration OpenSSL, `OPENSSL_CONF`, l’un des messages suivants peut s’afficher :
    
    - Un message d’erreur relatif aux informations de configuration impossibles à charger. Dans ce cas, saisissez à nouveau la commande ci-dessus avec le paramètre suivant : `-config ..\conf\openssl.cnf`.
    - Un avertissement que le répertoire `/usr/local/ssl` est introuvable. Ce répertoire n’existe pas sur Windows, et vous pouvez simplement ignorer ce message. Le fichier a été créé avec succès.
    
    Pour définir une variable d’environnement de configuration OpenSSL, consultez la section [Définir la variable d’environnement de configuration OpenSSL (facultatif)](#Set) dans cet article.
2. À l’invite, saisissez les informations requises.
    
    **Remarque :** pour **Nom courant**, entrez le nom de Tableau Server. Le nom de Tableau Server est l’URL qui sera utilisé pour accéder à Tableau Server. Par exemple, si vous accédez à Tableau Server en saisissant `tableau.example.com` dans la barre d’adresses de votre navigateur, `tableau.example.com` est le nom courant. Si le nom courant ne résout pas le nom du serveur, des erreurs se produisent lorsqu’un navigateur ou Tableau Desktop tente de se connecter à Tableau Server.

### Envoyer la demande CSR à une autorité de certification pour obtenir un certificat SSL

Envoyez la demande CSR à une autorité de certification (CA) pour demander le certificat numérique. Pour des informations, consultez l’article de la Wikipedia [Autorité de certification](http://en.wikipedia.org/wiki/Certificate_authority) et tout article associé qui vous aidera à déterminer la CA à utiliser.

### Utiliser la clé et le certificat pour configurer Tableau Server

Lorsque vous êtes en possession à la fois de la clé et du certificat de l’autorité de certification, vous pouvez configurer Tableau Server de manière à utiliser SSL. Consultez [Configurer SSL externe](https://help.tableau.com/current/server/fr-fr/ssl_config.htm) pour connaître la procédure.

## Pour les certificats SAN : modifier le fichier de configuration OpenSSL

Dans une installation standard d’OpenSSL, certaines fonctions ne sont pas activées par défaut. Pour utiliser SSL avec plusieurs noms de domaine, avant de générer la demande CSR, effectuez la procédure suivante pour modifier le fichier **openssl.cnf**.

1. Ouvrez Windows Explorer et accédez au dossier Apache **conf** pour Tableau Server.
    
    Par exemple : `C:\Program Files\Tableau\Tableau Server\packages\apache.<version_code>\conf`
2. Ouvrez **openssl.cnf** dans un éditeur de texte et trouvez la ligne suivante : `req_extensions = v3_req`
    
    Cette ligne peut être commentée avec un signe dièse (#) au début de la ligne.
    
    ![Le code montre comment définir les extensions à ajouter à une demande de certificat.](/tableau/current/fr-fr/server/fr-fr/Img/creating-ssl-cert-and-key1.png)
    
    Si la ligne est commentée, annulez le commentaire en supprimant les caractères **#** et **space** du début de la ligne.
3. Accédez à la section **\[ v3\_req \]** du fichier. Les premières lignes contiennent le texte suivant :
    
    `# Extensions to add to a certificate request   basicConstraints = CA:FALSE   keyUsage = nonRepudiation, digitalSignature, keyEncipherment`
    
    Après la ligne **keyUsage**, insérez la ligne suivante :
    
    `subjectAltName = @alt_names`
    
    Si vous créez un certificat SAN auto-signé, procédez ainsi pour donner au certificat l’autorisation de signer le certificat :
    
    1. Ajoutez `cRLSign` et `keyCertSign` à la ligne **keyUsage** pour qu’elle se présente ainsi : `keyUsage = nonRepudiation, digitalSignature, keyEncipherment, cRLSign, keyCertSign`
    2. Après la ligne **keyUsage**, insérez la ligne suivante : `subjectAltName = @alt_names`
4. Dans la section **\[alt\_names\]**, indiquez les noms de domaine que vous souhaitez utiliser avec SSL.
    
    `DNS.1 = [domain1]   DNS.2 = [domain2]   DNS.3 = [etc]`
    
    L’image suivante montre les résultats en surbrillance, avec le texte d’espace réservé que vous devez remplacer par vos noms de domaine.
    
    ![](/tableau/current/fr-fr/server/fr-fr/Img/creating-ssl-cert-and-key2.png)
5. Enregistrez et fermez le fichier.
6. Effectuez la procédure décrite dans la section [Créer une demande de signature de certificat à envoyer à une autorité de certification](#generate-csr) ci-dessus.

## Informations supplémentaires

Si vous préférez utiliser une version différente d’OpenSSL, vous pouvez la télécharger depuis [Open SSL pour Windows](http://gnuwin32.sourceforge.net/packages/openssl.htm).