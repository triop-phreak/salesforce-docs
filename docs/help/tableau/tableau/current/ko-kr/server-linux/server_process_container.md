---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de0537ef5b8caf2e5a94721014cc444d117e7b42741d1123350d1d8b81e19d13
title: Tableau Server 마이크로서비스 컨테이너
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_container.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_container.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ee4e2a928412dc556dae42670b439992d2e405e6c53c98053c90dd53bdef480
description: Understand and manage Tableau Server microservice containers.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 마이크로서비스 컨테이너

기본적으로, 대화형 마이크로서비스 컨테이너의 한 인스턴스는 응용 프로그램 서버(Vizportal)가 설치되어 있는 모든 노드에 추가되고 비대화형 마이크로서비스 컨테이너의 한 인스턴스는 백그라운더가 설치된 모든 노드에 추가됩니다. 마이크로서비스 컨테이너를 직접 추가할 수는 없지만 필요한 경우 TSM CLI를 사용하여 두 마이크로서비스 컨테이너의 인스턴스 수를 변경할 수 있습니다. 백그라운더 또는 응용 프로그램 서버의 모든 인스턴스가 노드에서 제거되면 컨테이너 프로세스도 제거됩니다.

마이크로서비스 컨테이너 및 마이크로서비스:

- 대화형 마이크로서비스 컨테이너:
    
    - MessageBus 마이크로서비스
    - 관계 쿼리 마이크로서비스
    - 자격 증명 서비스
    - 권장 사항 마이크로서비스(버전 2023.3.3에 추가됨)
- 비대화형 마이크로서비스 컨테이너:
    
    - 관계 수집기 마이크로서비스
    - 외부 콘텐츠 공급자 마이크로서비스
    - 흐름 공급자 마이크로서비스
    - 콘텐츠 공급자 마이크로서비스

## 마이크로서비스 컨테이너 상태 보기

TSM 상태 페이지를 사용하거나 명령줄에서 `tsm status -v` 명령을 사용하여 마이크로서비스 컨테이너 프로세스의 상태를 볼 수 있습니다. TSM 상태 페이지를 사용하여 [서버 프로세스 상태 보기](https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm) 각 컨테이너 프로세스의 상태가 표시되지만 컨테이너에 포함된 마이크로서비스의 상태는 볼 수 없습니다. 명령줄을 사용하는 경우 각 개별 마이크로서비스의 상태를 포함하여 더 많은 세부 정보가 표시됩니다.

### 마이크로서비스 컨테이너 상태

컨테이너 프로세스의 상태는 컨테이너 내의 마이크로서비스 상태에 따라 다릅니다. 컨테이너 프로세스 내의 모든 마이크로서비스가 예상대로 실행되는 경우 컨테이너 상태는 Active(활성)(TSM 상태 페이지) 또는 `running` (TSM 명령줄)입니다. 컨테이너 프로세스 내의 모든 마이크로서비스가 중지된 경우 컨테이너 상태는 Error(오류)(TSM 상태 페이지) 또는 `stopped` (TSM 명령줄)입니다. 마이크로서비스가 중지되었지만 하나 이상의 다른 마이크로서비스가 실행 중인 경우 컨테이너 상태는 Degraded(저하됨)(TSM 상태 페이지) 또는 `degraded` (TSM 명령줄)입니다.

컨테이너 프로세스 내의 모든 마이크로서비스의 상태가 실행 중인 경우 컨테이너 상태는 `Active`입니다. 컨테이너에 오류 상태(`stopped` )인 마이크로서비스가 있는 경우 컨테이너 프로세스 상태는 `degraded`입니다. 컨테이너의 모든 마이크로서비스가 오류 상태인 경우 컨테이너 상태는 `error`입니다.

TSM 상태 페이지에서 마이크로서비스 컨테이너 상태를 보려면

1. 브라우저에서 TSM을 엽니다.
    
    http://<tsm-computer-name>:8850
2. **Status(상태)**를 클릭합니다.
    
    이 페이지에는 대화형 마이크로서비스 컨테이너 및 비대화형 마이크로서비스 컨테이너 프로세스의 상태와 TSM 또는 Tableau Server의 일부로 실행되는 다른 프로세스의 상태가 표시됩니다.
    
    컨테이너 내의 개별 마이크로서비스에 대한 상태는 볼 수 없지만 컨테이너 프로세스의 상태가 Active(활성)(녹색 확인 표시)인 경우 포함된 마이크로서비스가 모두 예상대로 실행되는 것입니다. 개별 마이크로서비스의 상태를 보려면 TSM 명령줄을 사용합니다.
    
    **참고**: 이전 버전의 Tableau Server 상태 페이지에는 컨테이너 프로세스의 상태가 표시되지 않습니다. 이 2개의 상태 페이지 및 차이점에 대한 자세한 내용은 [서버 프로세스 상태 보기](https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm)를 참조하십시오.

TSM 명령줄에서 마이크로서비스 컨테이너 상태를 보려면

1. 초기 노드(TSM이 설치된 노드)에서 관리자로 명령 프롬프트를 엽니다.
2. 다음 명령을 실행합니다.
    
    `tsm status -v`
    
    명령 출력에는 컨테이너 서비스와 포함된 마이크로서비스의 상태가 표시됩니다.
    
    node1: TABLEAUSVR01
    Status: RUNNING
    'Tableau Server Gateway 0' is running.
    'Tableau Server Application Server 0' is running.
    'Tableau Server Interactive Microservice Container 0' is running.
        'MessageBus Microservice 0' is running.
        'Relationship Query Microservice 0' is running.
    'Tableau Server VizQL Server 0' is running.
    'Tableau Server VizQL Server 1' is running.
    'Tableau Server VizQL Server 2' is running.
    'Tableau Server VizQL Server 3' is running.
    'Tableau Server Cache Server 0' is running.
    'Tableau Server Cache Server 1' is running.
    'Tableau Server Coordination Service 0' is running.
    'Tableau Server Cluster Controller 0' is running.
    'Tableau Server Search And Browse 0' is running.
    'Tableau Server Backgrounder 0' is running.
    'Tableau Server Backgrounder 1' is running.
    'Tableau Server Non-Interactive Microservice Container 0' is running.
         'Relationship Ingestor Microservice 0' is running.
         'External Content Provider Microservice 0' is running.
         'Flow Provider Microservice 0' is running.
         'Content Provider Microservice 0' is running.
    'Tableau Server Data Server 0' is running.
    'Tableau Server Data Server 1' is running.
    'Tableau Server Data Engine 0' is running.
    'Tableau Server File Store 0' is running.
    'Tableau Server Repository 0' is running (Active Repository).
    'Tableau Server Tableau Prep Conductor 0' is running.
    'Tableau Server Elastic Server 0' is running.
    'Tableau Server Ask Data 0' is running.
    'Tableau Server Administration Agent 0' is running.
    'Tableau Server Administration Controller 0' is running.
    'Tableau Server Service Manager 0' is running.
    'Tableau Server License Manager 0' is running.
    'Tableau Server Client File Service 0' is running.
    'Tableau Server Database Maintenance 0' is stopped.
    'Tableau Server Backup/Restore 0' is stopped.
    'Tableau Server Site Import/Export 0' is stopped.
    'Tableau Server SAML Service 0' is stopped.
    c:\\Program Files\\Tableau\\Tableau Server\\packages\\scripts.near.18.1216.1859>