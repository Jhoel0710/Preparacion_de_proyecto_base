import { iniciar, sumar } from '../src/index';

describe('Pruebas base del proyecto', () => {
  test('sumar debe devolver la suma correcta', () => {
    expect(sumar(2, 3)).toBe(5);
  });

  test('iniciar debe devolver mensaje esperado', () => {
    expect(iniciar()).toBe('Proyecto base con CI configurado correctamente');
  });
});
