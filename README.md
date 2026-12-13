# tw-license-plate

Validate and normalize common Taiwan vehicle license plate formats
(`ABC-1234`, `AB-1234`, `1234-AB`, `123-ABC`, `ABC-123`).
No network, no dependencies.

```js
import { checkTaiwanPlate } from 'tw-license-plate';
checkTaiwanPlate('abc1234');
// { valid: true, normalized: 'ABC1234', display: 'ABC-1234',
//   format: 'ABC-1234', kind: 'car-or-motorcycle-current' }
```

Note: this checks the format only; it does not prove a plate was issued
or who owns the vehicle.

## Test

```bash
npm test
```

## License

MIT
