---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c58f748483fb2431c29f8d0e63f62ff62f66109236154ce02b7cd5f69986ad5
title: 클라이언트 파일 서비스 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/distrib_cfs.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/distrib_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 15db91efa11918ce778abe31bab4c4cb8b3154983ad2c0122581898656ec8509
description: Configure the Client File Service on additional nodes to manage shared files in a cluster.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 클라이언트 파일 서비스 구성

CFS(클라이언트 파일 서비스)가 다중 노드 클러스터에서 대부분의 공유 파일을 관리합니다. 예를 들어 인증 관련 인증서, 키 및 파일(OpenID, mutual SSL, SAML 및 Kerberos)과 사용자 지정 파일이 CFS로 관리됩니다.

TSM(Tableau 서비스 관리자)과 Tableau Server를 처음 설치하면 초기 노드에 CFS의 단일 인스턴스가 구성됩니다. 다른 노드에서 추가 인스턴스를 구성할 수 있으므로 이를 구성해야 합니다.

클러스터에 있는 노드가 CFS의 유일한 인스턴스를 실행하는 경우 해당 노드에 장애가 발생하면 CFS로 관리되는 모든 파일이 손실되며 인증서 및 사용자 지정 이미지를 다시 가져오고 관련 구성을 변경하여 CFS를 다시 채워야 합니다.CFS로 관리되는 파일 목록은 [Tableau Server 클라이언트 파일 서비스](https://help.tableau.com/current/server-linux/ko-kr/server_process_cfs.htm)를 참조하십시오.

다음과 같은 제한 및 권장 사항을 염두에 두십시오.

- 모든 Tableau Server 설치에는 하나 이상의 CFS 인스턴스가 있어야 합니다. CFS의 모든 인스턴스를 제거할 수는 없습니다.
- 한 노드에 둘 이상의 인스턴스를 구성하지 않는 것이 좋습니다. 추가 인스턴스는 어떠한 이점도 제공하지 않으며 리소스 낭비일 수 있습니다.
- 조정 서비스를 배포하는 각 노드에 CFS 인스턴스를 구성하는 것이 좋습니다. 따라서 중복성을 제공하고 노드 장애 시 예상치 못한 오류로부터 Tableau Server를 보호할 수 있습니다.

이 문서에서는 CFS 인스턴스를 추가하거나 제거하는 방법에 대해 설명합니다. 웹 UI를 사용하여 CFS를 구성할 수 없습니다. CLI를 사용하여 CFS를 추가하거나 제거해야 합니다. 절차는 프로세스를 노드에 추가할 때 사용하는 절차와 동일합니다.

## 추가 노드에 CFS 구성

1. 초기 노드에서 터미널 세션을 엽니다.
2. CFS를 추가하려는 노드의 노드 ID를 찾습니다.
    
    `tsm topology list-nodes -v`
3. 노드, 프로세스 및 단일 인스턴스를 지정하여 노드에 CFS를 추가합니다.
    
    예를 들어 다음 명령은 CFS의 인스턴스를 노드 2에 추가합니다.
    
    `tsm topology set-process -n node2 -pr clientfileservice -c 1`
    
    이미 CFS가 구성되어 있는 노드에 CFS 인스턴스를 추가하려고 하면 노드에 이미 인스턴스가 있음을 알리는 오류 메시지가 표시됩니다.
    
    추가 노드에 CFS를 추가하려면 각 노드에 대해 이 단계를 반복합니다.
4. 변경 내용을 적용합니다.
    
    `tsm pending-changes apply`