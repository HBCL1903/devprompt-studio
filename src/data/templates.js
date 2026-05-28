export const categories = [
  { id: 'all', name: 'Todos' },
  { id: 'refactoring', name: 'Refatoração' },
  { id: 'debug', name: 'Debug' },
  { id: 'tests', name: 'Testes' },
  { id: 'docs', name: 'Documentação' },
  { id: 'architecture', name: 'Arquitetura' }
];

export const builtInTemplates = [
  {
    id: 'refactor-pro',
    name: 'Refatorador Pro',
    category: 'refactoring',
    description: 'Melhore a legibilidade, performance e siga as boas práticas do seu código.',
    icon: 'Sparkles',
    fields: [
      {
        name: 'code',
        type: 'codearea',
        label: 'Código Fonte',
        placeholder: '// Cole o código que deseja refatorar aqui...',
        required: true
      },
      {
        name: 'language',
        type: 'select',
        label: 'Linguagem',
        options: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'Go', 'PHP', 'C++', 'Rust'],
        defaultValue: 'JavaScript',
        required: true
      },
      {
        name: 'goal',
        type: 'select',
        label: 'Foco Principal',
        options: [
          'Legibilidade e Clareza (Clean Code)',
          'Performance e Otimização de Recursos',
          'Princípios SOLID e Modularidade',
          'Remover código duplicado e simplificar complexidade'
        ],
        defaultValue: 'Legibilidade e Clareza (Clean Code)',
        required: true
      },
      {
        name: 'framework',
        type: 'input',
        label: 'Framework / Biblioteca (Opcional)',
        placeholder: 'Ex: React, NestJS, Django, Spring Boot',
        required: false
      }
    ],
    generate: (inputs) => {
      const frameworkStr = inputs.framework ? ` usando o ecossistema do ${inputs.framework}` : '';
      return `Você é um Engenheiro de Software Sênior especialista em refatoração e arquitetura de código limpo.
Sua tarefa é refatorar o código escrito em ${inputs.language}${frameworkStr} fornecido abaixo.

### Código Original:
\`\`\`${inputs.language.toLowerCase()}
${inputs.code}
\`\`\`

### Meta de Refatoração:
Por favor, refatore o código focando em: **${inputs.goal}**.

### Instruções Específicas:
1. Garanta que o comportamento funcional original do código seja rigorosamente mantido.
2. Siga as melhores práticas da linguagem ${inputs.language} (ex: padrões de nomenclatura, tratamento de exceções, simplicidade).
3. Reduza a complexidade ciclomática sempre que possível.
4. Explique brevemente as principais melhorias implementadas em tópicos.
5. Apresente o código refatorado final dentro de um bloco de código Markdown apropriado.`;
    }
  },
  {
    id: 'bug-hunter',
    name: 'Detetive de Bugs',
    category: 'debug',
    description: 'Encontre erros, exceções e falhas lógicas no código com soluções diretas.',
    icon: 'Bug',
    fields: [
      {
        name: 'code',
        type: 'codearea',
        label: 'Código com Problema',
        placeholder: '// Cole o código que está falhando ou apresentando bug...',
        required: true
      },
      {
        name: 'errorLog',
        type: 'textarea',
        label: 'Mensagem de Erro ou Comportamento Incorreto',
        placeholder: 'Cole o stack trace de erro ou descreva o comportamento inadequado que está ocorrendo...',
        required: true
      },
      {
        name: 'expected',
        type: 'textarea',
        label: 'Comportamento Esperado',
        placeholder: 'Descreva o que o código deveria fazer quando executado com sucesso...',
        required: false
      },
      {
        name: 'language',
        type: 'select',
        label: 'Linguagem',
        options: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'Go', 'PHP', 'C++', 'Rust'],
        defaultValue: 'JavaScript',
        required: true
      }
    ],
    generate: (inputs) => {
      const expectedStr = inputs.expected ? `\n\n### Comportamento Esperado:\n${inputs.expected}` : '';
      return `Você é um Engenheiro de Software especialista em depuração de sistemas e resolução de bugs complexos.
Analise o código escrito em ${inputs.language} e a mensagem de erro/falha fornecida para propor uma correção exata.

### Código Analisado:
\`\`\`${inputs.language.toLowerCase()}
${inputs.code}
\`\`\`

### Sintomas / Logs de Erro:
${inputs.errorLog}${expectedStr}

### Requisitos da Resposta:
1. Explique a causa raiz do problema de maneira didática e técnica (por que o erro acontece).
2. Forneça o código corrigido completo dentro de um bloco de código Markdown apropriado.
3. Garanta que a correção seja segura, tratando possíveis casos nulos, exceções ou brechas de segurança no trecho afetado.
4. Liste os arquivos ou linhas principais que exigem a modificação.`;
    }
  },
  {
    id: 'unit-tester',
    name: 'Mestre dos Testes',
    category: 'tests',
    description: 'Gere suítes de testes unitários completas cobrindo happy paths e edge cases.',
    icon: 'ShieldCheck',
    fields: [
      {
        name: 'code',
        type: 'codearea',
        label: 'Código a ser Testado',
        placeholder: '// Cole a classe, função ou componente que deseja testar...',
        required: true
      },
      {
        name: 'framework',
        type: 'select',
        label: 'Framework / Biblioteca de Teste',
        options: ['Jest / Vitest', 'React Testing Library', 'PyTest (Python)', 'JUnit (Java)', 'Playwright', 'Cypress'],
        defaultValue: 'Jest / Vitest',
        required: true
      },
      {
        name: 'coverage',
        type: 'select',
        label: 'Foco de Cobertura',
        options: [
          'Completo (Cenários Felizes, Erros e Casos Extremos)',
          'Casos de Borda e Parâmetros Inválidos (Edge Cases)',
          'Apenas Mocks de Dependências e Chamadas de API'
        ],
        defaultValue: 'Completo (Cenários Felizes, Erros e Casos Extremos)',
        required: true
      }
    ],
    generate: (inputs) => {
      return `Você é um Engenheiro de QA Automatizado e Desenvolvedor focado em qualidade de software.
Sua missão é escrever uma suíte de testes unitários completa utilizando o framework **${inputs.framework}** para o código fornecido abaixo.

### Código Alvo dos Testes:
\`\`\`
${inputs.code}
\`\`\`

### Foco de Cobertura Solicitado:
**${inputs.coverage}**

### Diretrizes de Teste:
1. Organize os testes de forma limpa usando blocos descriptivos padrão (ex: \`describe\` / \`it\` ou \`test\` dependendo do framework).
2. Escreva asserções claras e compreensíveis.
3. Se aplicável, simule (mock) dependências externas como chamadas de rede, conexões de banco de dados ou arquivos locais.
4. Garanta a cobertura de cenários de sucesso, valores nulos/vazios e tratamento correto de erros esperados.
5. Escreva o código de teste completo pronto para ser copiado e colado em um arquivo de teste padrão.`;
    }
  },
  {
    id: 'code-documenter',
    name: 'Explicador e Documentador',
    category: 'docs',
    description: 'Crie documentações detalhadas no padrão JSDoc, Sphinx ou explicações didáticas.',
    icon: 'BookOpen',
    fields: [
      {
        name: 'code',
        type: 'codearea',
        label: 'Código para Documentar',
        placeholder: '// Cole a função ou classe que precisa de documentação...',
        required: true
      },
      {
        name: 'format',
        type: 'select',
        label: 'Formato da Documentação',
        options: [
          'Documentação em Linha Padrão (JSDoc / Python Docstring / XML JavaDoc)',
          'Explicação Didática Passo a Passo (Ideal para Onboarding de Devs)',
          'Estruturação de um arquivo README.md explicativo para o Módulo'
        ],
        defaultValue: 'Documentação em Linha Padrão (JSDoc / Python Docstring / XML JavaDoc)',
        required: true
      },
      {
        name: 'language',
        type: 'select',
        label: 'Linguagem',
        options: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'Go', 'PHP', 'Ruby', 'Rust'],
        defaultValue: 'JavaScript',
        required: true
      }
    ],
    generate: (inputs) => {
      return `Você é um excelente Redator Técnico de Software (Technical Writer) e Engenheiro de Software.
Escreva uma documentação e explicação de alta qualidade para o código fornecido abaixo em ${inputs.language}.

### Código Original:
\`\`\`${inputs.language.toLowerCase()}
${inputs.code}
\`\`\`

### Formato Solicitado:
**${inputs.format}**

### Diretrizes Específicas:
1. Siga rigidamente a convenção padrão de documentação para a linguagem ${inputs.language} (ex: tags JSDoc, Docstring no formato Google ou Sphinx, etc.).
2. Explique com clareza a finalidade de cada parâmetro de entrada, tipos aceitos e a estrutura do retorno.
3. Se houver efeitos colaterais (side-effects) ou lançamento de exceções, documente-os explicitamente.
4. Forneça o código documentado final e, se solicitado, adicione uma explicação didática das seções mais complexas em tópicos fáceis de ler.`;
    }
  },
  {
    id: 'architecture-reviewer',
    name: 'Revisor de Arquitetura',
    category: 'architecture',
    description: 'Avalie a qualidade de design contra Clean Arch, DDD ou padrões GoF.',
    icon: 'GitBranch',
    fields: [
      {
        name: 'code',
        type: 'codearea',
        label: 'Código ou Estrutura do Sistema',
        placeholder: '// Cole o arquivo de classe, rota, ou estrutura que deseja avaliar arquiteturalmente...',
        required: true
      },
      {
        name: 'pattern',
        type: 'select',
        label: 'Padrão / Filosofia de Referência',
        options: [
          'Clean Architecture / Arquitetura Hexagonal',
          'Domain-Driven Design (DDD) - Padrões Táticos',
          'Padrões de Projeto Clássicos GoF (Creational, Structural, Behavioral)',
          'Padrões de Integração e Separação de Camadas (MVC / MVVM)'
        ],
        defaultValue: 'Clean Architecture / Arquitetura Hexagonal',
        required: true
      },
      {
        name: 'feedback',
        type: 'textarea',
        label: 'Requisitos / Dores de Arquitetura Específicos (Opcional)',
        placeholder: 'Ex: O código está muito acoplado à camada de banco de dados, como posso isolar isso?',
        required: false
      }
    ],
    generate: (inputs) => {
      const feedbackStr = inputs.feedback ? `\n\n### Dores Específicas Relatadas:\n${inputs.feedback}` : '';
      return `Você é um Arquiteto de Software Sênior especialista em design de sistemas resilientes, extensíveis e de alta coesão.
Analise o código estrutural fornecido sob a perspectiva de: **${inputs.pattern}**.
${feedbackStr}

### Código sob Análise:
\`\`\`
${inputs.code}
\`\`\`

### Estrutura do Relatório de Arquitetura Requerido:
1. **Pontos Fortes**: O que o código atual faz bem em termos de separação de responsabilidades.
2. **Violações Arquiteturais**: Identifique acoplamentos rígidos, falta de coesão, vazamento de abstração ou quebras nos princípios da filosofia de referência.
3. **Recomendações e Refatoração**: Forneça um plano de melhorias prático.
4. **Exemplo Prático**: Apresente um trecho de código reestruturado que exemplifique o isolamento correto de acordo com o padrão ${inputs.pattern}.`;
    }
  }
];
