---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 316606823c4196252938362603255aa18c7637fc9d83ffccbddb82d0d3e8f3d1
title: 외부 파일 저장소에 대한 성능 고려 사항
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_external_filestore_performance.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_external_filestore_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e59250afe70091b3290160c360706d817211bff7ad1056bea6588007035543c9
description: Understand performance considerations for External File Store on Tableau Server.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 외부 파일 저장소에 대한 성능 고려 사항

이 항목에는 외부 파일 저장소가 있을 때 최적의 성능을 보장하기 위해 고려해야 하는 요소들이 나와 있습니다.

파일 저장소가 Tableau Server 외부에 구성된 이 시나리오에서는 추출을 네트워크 공유에 저장합니다. 즉, Tableau Server는 네트워크를 통해 이 데이터에 액세스합니다. 최적의 성능을 보장하려면 다음을 고려하는 것이 좋습니다.

- 엔터프라이즈급 저장소 시스템을 사용하여 신뢰성과 높은 데이터 액세스 성능을 보장합니다.
- 저장소 시스템이 충분한 읽기 IOPS를 지원합니다.
    - SSD(Solid State Drive)를 사용합니다. 회전 디스크를 사용하는 것이 유일한 옵션인 경우 가장 빠르고 최대한 많은 디스크를 사용합니다.
- 네트워크 인프라가 다음을 지원합니다.
    
    - Tableau Server와 저장소 시스템 사이에서 고속 데이터 전송을 지원하는 10GB 이상의 이더넷
    - Tableau Server와 저장소 시스템 사이에서 10밀리초 미만의 저장소 지연 시간
    
    위 추천 항목은 Tableau 팀이 수행한 테스트에 기반합니다. 사용자의 요구 사항과 성능은 다를 수 있습니다. 사용자가 고유한 벤치마크를 만들어 성능을 평가하고 리소스 요구 사항을 결정하는 것이 좋습니다.
    
    벤치마크를 만들 때 핵심 메트릭 중 하나로 통합 문서 로드 시간을 포함하는 Tableau Server의 종합적인 성능을 고려합니다. 이것은 외부 파일 저장소가 추출 기반 통합 문서에 가장 큰 영향을 미치므로 이 구성에서 특히 중요합니다.
    
    [Tabjolt](https://github.com/tableau/tabjolt)를 사용하여 벤치마크를 수행할 수 있습니다.

## 이 작업을 수행할 수 있는 사용자

Tableau Server 관리자는 Tableau Server 성능을 모니터링합니다. 그러나 이러한 리소스의 구성을 변경하기 위해 액세스해야 하는 네트워크, 하드웨어 및 저장소에 대한 고려 사항이 있습니다. 또한 이러한 리소스에 액세스할 수 없는 경우 네트워크 관리자와 협력하여 변경할 수도 있습니다.