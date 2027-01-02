---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11ee3757315231e77312894123948cfc7bb82b56382ede0dbcd1319cbfcff465
title: Resource Monitoring Tool 제거
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server/ko-kr/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08898e07240f1931c456431d1561aaae0cad69f8591ae14add0c7ec92d9661ce
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Resource Monitoring Tool 제거

Resource Monitoring Tool 설치 프로그램에는 설치 제거 프로그램이 있습니다. Windows에서 실행하는 경우 **프로그램 추가/제거**에서 설치 제거 프로그램을 실행할 수 있습니다.

**참고:** Resource Monitoring Tool를 제거하는 동안 문제가 발생한 경우 [RMT 제거 오류 문제 해결](https://help.tableau.com/current/server/ko-kr/rmt-troubleshoot-uninstall.htm)을 참조하십시오.

다음 단계에 따라 Resource Monitoring Tool를 제거합니다.

1. 완전히 제거하려면 다음 프로그램을 모두 제거하십시오.
    
    RMT 서버에 설치된 프로그램:
    
    - Tableau Resource Monitoring Tool
    - Tableau Resource Monitoring Tool Erlang Configuration
    - Tableau Resource Monitoring Tool PostgreSQL Configuration
    - Tableau Resource Monitoring Tool Prerequisites
    - Tableau Resource Monitoring Tool Prerequisites Setup
    - Tableau Resource Monitoring Tool RabbitMQ Configuration
    
    에이전트 컴퓨터에서 Tableau Resource Monitoring Tool 에이전트를 제거합니다.
2. 위에 나열된 모든 프로그램을 제거한 후 RMT 서버 및 에이전트 컴퓨터에서 Tableau Resource Monitoring Tool 디렉터리를 삭제합니다. 데이터 디렉터리의 기본 위치는 `C:\Program Files\Tableau\Tableau Resource Monitoring Tool`입니다.
    
    **참고:** Tableau Resource Monitoring Tool 디렉터리를 삭제하지 않으면 이후에 Resource Monitoring Tool를 다시 설치하는 경우 사용자 이름 및 비밀번호, 구성 설정 등과 같은 특정 정보가 유지되고 다시 사용됩니다.

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool를 제거하려면 다음이 모두 필요합니다.

- Resource Monitoring Tool를 설치하는 컴퓨터에 대한 관리자 사용 권한
- Tableau Server 관리자 사이트 역할
- Resource Monitoring Tool 관리자 계정