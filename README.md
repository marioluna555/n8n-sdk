# @marioluna555/n8n-sdk

SDK en TypeScript para interactuar con la [API pública de N8N](https://docs.n8n.io/api/).

## Instalación

El paquete se publica en el GitHub Package Registry:

```bash
npm install @marioluna555/n8n-sdk
```

Para autenticarse contra el registro de GitHub, añade un archivo `.npmrc`:

```
@marioluna555:registry=https://npm.pkg.github.com
```

## Uso

```typescript
import { N8nClient } from '@marioluna555/n8n-sdk';

const client = new N8nClient({
  baseUrl: 'https://tu-instancia-n8n.com',
  apiKey: 'n8n_api_...',
  // internalSecret: 'opcional', // para endpoints internos
});
```

El cliente expone tres recursos: `workflows`, `credentials` y `tags`.

### Workflows

```typescript
const workflows = await client.workflows.list();
const byTags = await client.workflows.listByTags(['producción', 'api']);
const workflow = await client.workflows.get('ID_DEL_WORKFLOW');

const nuevo = await client.workflows.create({
  name: 'Mi workflow',
  nodes: [],
  connections: {},
});

await client.workflows.update(nuevo.id, { name: 'Renombrado' });
await client.workflows.activate(nuevo.id);
await client.workflows.deactivate(nuevo.id);
await client.workflows.updateTags(nuevo.id, [{ id: 'ID_DEL_TAG' }]);
await client.workflows.delete(nuevo.id);
```

Clonar un workflow regenera los `webhookId` y `path` de los nodos webhook:

```typescript
const { workflow, baseWorkflowName } = await client.workflows.clone(
  'ID_BASE',
  { name: 'Copia', tagIds: ['ID_DEL_TAG'] },
);
```

### Credentials

```typescript
const credentials = await client.credentials.list();
const schema = await client.credentials.getSchema('httpHeaderAuth');

const cred = await client.credentials.create({
  name: 'API key',
  type: 'httpHeaderAuth',
  data: { name: 'X-Api-Key', value: 'secreto' },
});

await client.credentials.delete(cred.id);
```

### Tags

```typescript
const tag = await client.tags.get('ID_DEL_TAG');
const porNombre = await client.tags.getByName('producción'); // Tag | null

const creado = await client.tags.create('nuevo-tag');
await client.tags.delete(creado.id);
```

## Manejo de errores

Los errores de la API se lanzan como `N8nApiError`:

```typescript
import { N8nApiError } from '@marioluna555/n8n-sdk';

try {
  await client.workflows.get('NO_EXISTE');
} catch (err) {
  if (err instanceof N8nApiError) {
    console.error(err.status, err.method, err.url);
  }
}
```

## Desarrollo

```bash
npm run build         # Compila TypeScript a dist/
npm run build:watch   # Modo watch
```
