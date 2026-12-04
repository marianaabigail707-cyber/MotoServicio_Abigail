import { useState, type FormEvent } from "react";
import { getCustomers } from "../../api/customers";
import { useApi } from "../../Hooks/useApi";
import { getCategories } from "../../api/categories";

function Form() {
  const clientes = useApi(getCustomers, []);
  const categorias = useApi(getCategories, []);
  const [referencia, setReferencia] = useState("");
  const [precio, setPrecio] = useState("");

  const [clienteId, setClienteId] = useState("");
  const [categoriaId, setCategoriaId] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    console.log("El clientes se llama: ", clienteId);
    console.log("El tipo de su paquete es: ", categoriaId);
    console.log("La referencia de su casa es:", referencia);
    console.log("Se le va a cobrar: ", precio);
  };

  return (
    <section className="bg-surface-container-lowest rounded-2xl p-5 border border-border-subtle shadow-sm flex flex-col gap-4">
      <div>
        <h1 className="text-base font-bold text-on-surface">
          Registrar Pedido
        </h1>
        <p className="text-xs text-secondary mt-0.5">
          Ingresa los datos esenciales de la carrera
        </p>
      </div>

      {clientes.error && (
        <div className="text-sm text-red-600 px-1">
          No se pudieron cargar los clientes
        </div>
      )}

      {categorias.error && (
        <div className="text-sm text-red-600 px-1">
          No se pudieron cargar las categorias
        </div>
      )}

      <form
        className="flex flex-col gap-3.5"
        id="orderForm"
        onSubmit={handleSubmit}
      >
        {/* Nombre del Cliente  */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-secondary">
            Nombre del Cliente
          </label>
          <div className="flex gap-2">
            <select
              value={clienteId}
              onChange={(t) => setClienteId(t.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-border-subtle bg-surface text-sm text-on-surface focus:outline-none focus:border-primary focus:bg-white trasition-all"
              id="clientName"
              required
            >
              <option value="" disabled>
                Seleccione un cliente
              </option>
              {clientes.data.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre} {c.apellido_paterno} {c.apellido_materno}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="shrink-0 h-11 px-3 rounded-xl border border-primary text-primary text-sm font-semibold flex items-center gap-1 hover:bg-primary hover:text-white transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">
                person_add
              </span>
              Nuevo
            </button>
          </div>
        </div>
        {/* Tipo de Producto */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-secondary">
            Tipo de Producto
          </label>
          <select
            value={categoriaId}
            onChange={(t) => setCategoriaId(t.target.value)}
            className="w-full h-11 px-3.5 rounded-xl border border-border-subtle bg-surface text-sm text-on-surface focus:outline-none focus:border-primary focus:bg-white trasition-all"
            id="productType"
            required
          >
            <option value="" disabled>
              Seleccione una categoria
            </option>
            {categorias.data.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>
        </div>
        {/* Referencia del Destino / Dirección */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-secondary">
            Referencia del Destino / Dirección
          </label>
          <input
            className="w-full h-11 px-3.5 rounded-xl border border-border-subtle bg-surface text-sm text-on-surface placeholder:text-secondary/50 focus:outline-none focus:border-primary focus:bg-white transition-all"
            id="destAddress"
            placeholder="Ej. Av. Las Camelias #420"
            required
            type="text"
            value={referencia}
            onChange={(r) => setReferencia(r.target.value)}
          />
        </div>
        {/* Costo del Servicio */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-secondary">
            Costo del Servicio ($)
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-3.5 text-sm font-bold text-secondary">
              $
            </span>
            <input
              className="w-full h-11 pl-8 pr-3.5 rounded-xl border border-border-subtle bg-surface text-sm font-semibold text-on-surface placeholder:text-secondary/50 focus:outline-none focus:border-primary focus:bg-white transition-all"
              id="serviceCost"
              min="0"
              placeholder="0.00"
              required
              step="0.25"
              type="number"
              value={precio}
              onChange={(p) => setPrecio(p.target.value)}
            />
          </div>
        </div>
        {/* Botón Directo y Sobrio */}
        <button
          className="mt-1.5 w-full h-12 bg-primary hover:bg-primary-dark text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.99] transition-all shadow-sm"
          type="submit"
        >
          <span className="material-symbols-outlined text-[18px]">
            navigation
          </span>
          <span>Guardar Pedido / Trazar Ruta</span>
        </button>
      </form>
    </section>
  );
}

export default Form;
