---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b4295b0999a75f51fa5c8f16cf6fd71109069ffd7f3d771d2b74de8883e5e7d
title: Tableau Server 토폴로지 변경 사항
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/rmt-tableau-server-topology-changes.md
canonical_url: https://help.tableau.com/current/server/ko-kr/rmt-tableau-server-topology-changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f274d8dfc637738f078892950946ed3ce0efbfabf8edb19a1cb9c84aac8c01ed
description: Update the Resource Monitoring Tool after Tableau Server topology changes.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 토폴로지 변경 사항

이 문서는 Tableau Server의 특정 토폴로지를 변경할 때 필요한 작업을 이해하는 데 유용한 정보를 제공합니다. 이러한 변경 사항에는 노드 추가 또는 제거, 노드의 프로세스 추가 또는 제거, 노드의 프로세스 수 변경이 포함됩니다.

## 노드 추가

Tableau Server에 새 노드를 추가한 경우 해당 노드에 에이전트 설치해야 합니다. Tableau Server 클러스터에 에이전트를 설치하는 것에 대한 자세한 내용은 [Tableau Resource Monitoring Tool 설치](https://help.tableau.com/current/server/ko-kr/rmt-admin-installation.htm#installing-agent-on-multinode-tableau-server)를 참조하십시오. 에이전트를 설치하기 전에는 이 노드에 대한 정보가 보고서에 포함되지 않습니다.

## 노드 제거

Tableau Server 클러스터에서 기존 노드를 제거한 경우 RMT 서버에서 환경을 업데이트해야 합니다.

**다음 단계에 따라 환경을 업데이트합니다.**

1. RMT 서버 웹 인터페이스에 로그인합니다.
2. **관리** 메뉴에서 **환경**을 선택합니다. 이 변경 사항을 적용해야 하는 환경을 선택합니다.
    
    ![Tableau Resource Monitoring Tool Admin 메뉴입니다.](/tableau/current/ko-kr/server/ko-kr/Img/rmt-admin-environment-menu.png)
3. **환경 편집**을 선택합니다. 환경에 대한 보다 자세한 정보가 나타납니다.
    
    ![환경을 만들고 편집하기 위한 단추입니다.](/tableau/current/ko-kr/server/ko-kr/Img/rmt-env-edit.png)
4. **서버** 탭에서 Tableau Server에서 제거된 노드를 선택하고 **삭제**를 선택합니다.
    
    참고: 호스트 이름이 노드의 이름 또는 IP 주소와 일치해야 합니다.
    
    ![Demo Dot 환경 내의 서버 제어판입니다.](/tableau/current/ko-kr/server/ko-kr/Img/rmt-remove-node.png)

## 에이전트 다시 등록

에이전트를 다시 등록해야 하는 상황이 있을 수 있습니다. 이러한 사용 사례 중 하나는 노드 하나 또는 전체 Tableau 클러스터를 다른 환경으로 지정하려는 경우입니다. 또 다른 예는 Tableau Server 노드의 이미지를 다시 생성하고 에이전트를 설치 및 다시 등록해야 하는 경우입니다. 다음 지침에 따라 에이전트를 다시 등록합니다.

기록 모니터링 데이터를 보존할지 여부에 따라 에이전트를 다시 등록하는 두 가지 방법이 있습니다.

1. RMT 서버 웹 인터페이스에서 **Admin(관리)** -> **Environments(환경)**로 이동합니다. 환경을 선택합니다. **Servers(서버)** 탭에서 에이전트를 다시 등록할 노드를 클릭하여 편집합니다. 그러면 **Server Details(서버 세부 정보)** 페이지가 나타납니다. 이 환경에서 이 노드에 대한 에이전트 등록을 제거하는 **De-register(등록 취소)**를 선택합니다. 이제 rmtadmin register 명령을 실행하고 이 노드에 에이전트를 등록할 수 있습니다. 이 방법은 이 노드에서 수집된 모니터링 기록을 보존합니다.
2. RMT 서버 웹 인터페이스에서 **Admin(관리)** -> **Environments(환경)**로 이동합니다. 환경을 선택합니다. **Servers(서버)** 탭에서 삭제를 클릭하여 이 환경에서 이 노드에 대한 에이전트 등록을 완전히 제거합니다. 이렇게 하면 이 노드에서 수집된 기록 모니터링 데이터도 제거됩니다. 기록이 손실되어도 괜찮은 시나리오에 이 방법을 사용하십시오. 예를 들어 이 노드를 새 환경으로 지정하려는 경우 기록 데이터를 제거하고 새로 시작하는 것이 허용될 수 있습니다.

**참고**: RMT 서버 웹 인터페이스에서 Tableau Server의 각 노드를 **서버**라고 합니다. 전체 Tableau Server가 환경을 구성합니다. 자세한 내용은 [개념](https://help.tableau.com/current/server/ko-kr/rmt-concepts.htm)을 참조하십시오.

## 이 작업을 수행할 수 있는 사용자

토폴로지를 변경하려면 Tableau Server 및 Resource Monitoring Tool 모두에서 관리자여야 합니다.