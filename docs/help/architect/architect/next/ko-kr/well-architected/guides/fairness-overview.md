---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 046def6bb46aea234656da35a3257c7608f5d684a744cea104446ef2e01e732f
title: 공정성 - 패턴
collection: architect
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/architect/next/ko-kr/well-architected/guides/fairness-overview.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/fairness-overview.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 2aaddd61c9fc9e1d3655a1eed7832bcdc1de9f181d6e19b415b35c0aedb2ad0e
products:
  - 잘 설계된 프레임워크
  - Architect Site Content Repo
---
# 공정성 - 패턴

공정성 기둥은 액세스 가능성, AI 윤리, 인적 감독, 편차 완화, 공정한 디자인에 중점을 두므로 솔루션은 모든 사용자에게 공정하게 서비스를 제공합니다. 이러한 패턴은 필의 설계 원리를 구체적이고 검토 가능한 관행으로 전환합니다. 솔루션에서 찾을 항목, 좋은 모양, 저하되는 안티 패턴입니다.

## 설계 원칙

이러한 패턴은 공정성 기둥의 설계 원리를 실행합니다. 원칙은 아키텍처의 결정에 영향을 미치지만, 그 자체로 공정한 결과를 얻을 수는 없습니다. 각 원칙 뒤에 있는 전체 지침을 보려면 [공정성 기둥](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/fairness.md)과 함께 읽어보십시오.

- **Lightning 접근성 패턴 디자인** — WCAG 2.2 AA에 대해 검증된 SLDS 및 표준 Lightning 웹 구성 요소를 사용하여 구축하고 보조 기술 테스트를 통해 사용자 지정 구성 요소를 확인합니다.
- 각 모델 유형에 적합한 도구를 사용하여 편차를 **감소 및 모니터링** — 각 모델 유형에 적합한 장비를 사용하여 배포 전에 지속적으로 공정한 결과를 얻기 위해 모델 출력을 검증합니다.
- **데이터 보호 컨트롤을 위한 Leverage Shield Platform Encryption** — 민감한 속성을 보호하고 이벤트 모니터링 로그를 SIEM으로 라우팅하여 조작 가능한 감사 추적을 제공합니다.
- **고수 예측**에 대한 검토 워크플로를 설계합니다. 승인 프로세스 및 신뢰 임계값을 구성하여 결과 예측이 적절한 인적 검토를 받도록 합니다.
- **차별을 위해 조직 전체 기본값(OWD) 및 필드 수준 보안(FLS)을 적용**합니다. 기본적으로 액세스를 제한하고 각 역할에 필요한 사항만 부여하여 민감한 특성을 노출하지 않습니다.
- 플랫폼 동의를 통해 **사용자 에이전시 지원** — 사용 사례별로 세부적인 AI 동의를 추적하고 가능한 경우 사용자가 AI 기반 기능과 인적 대안을 사용하지 못하도록 합니다.

## 해당 패턴 사용 방법

각 범주는 **모형**(좋은 모양)과 **반모형**(방지할 사항)을 쌍으로 구성하여 구역별로 솔루션 영역을 검토할 수 있습니다. 필요한 공정성 결과부터 시작합니다.

- **모두가 경험을 이용할 수 있게 하려면 어떻게 합니까?** WCAG 규정 준수, 보조 기술 지원 및 포괄적인 디자인을 위한 **가용성** 사용
- ** 책임 있고 공정한 AI 구축?** 편향 완화, 공정성 메트릭, 인적 감독, 비차별, 동의에 **AI 윤리**를 사용합니다.
- **생산의 운영 에이전트?** 편향 감지, 투명한 AI, 공정한 에이전트 행동을 위해 **에이전트 패턴을** 사용합니다.

## 패턴 범주

### [가용성](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/fairness-accessibility-patterns.md)
WCAG 준수, 보조 기술 지원, 포괄적인 디자인, 액세스 가능한 사용자 환경에 대한 패턴입니다.

### [에이전트 패턴](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/fairness-agentic-patterns.md)
편향 감지, 투명한 AI, 공정한 에이전트 행동 등 에이전트 시스템에 대한 공정성 패턴입니다.

### [AI 윤리](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/fairness-ai-ethics-patterns.md)
윤리적 AI 개발, 편차 완화, 공정성 메트릭, 인적 감독, 차별 제외, 동의, 책임 있는 AI 관행에 대한 패턴

## 관련 자원

- [공정성 기둥](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/fairness.md) — 이러한 패턴이 구현하는 설계 원리와 건축 지침
- 에이전트 기반 솔루션의 [공정성](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/agentic-enterprise-fairness.md) 지침
- [완벽하게 설계된 프레임워크](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/framework.md) — 공정성은 다른 기둥과 함께 어울리는 방법
- [Patterns 및 Anti-Patterns](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/patterns-and-anti-patterns.md) — 모든 기둥에 걸친 전체 패턴 라이브러리
