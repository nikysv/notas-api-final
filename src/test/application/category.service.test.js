import CategoryService from "../../application/use-cases/category.service.js";
import { jest } from "@jest/globals";

const mockCategoryRepository = {
  save: jest.fn(),
  findByUserId: jest.fn(),
  findById: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

describe("CategoryService - Pruebas Unitarias", () => {
  let categoryService;

  beforeEach(() => {
    jest.clearAllMocks();
    categoryService = new CategoryService(mockCategoryRepository);
  });

  // Happy Path: Crear una categoría exitosamente
  test("Crear: debería crear y guardar una categoría correctamente (Happy Path)", async () => {
    const data = {
      name: "Ideas",
      description: "Categoría para guardar ideas innovadoras",
      userId: "user_123",
    };

    const expectedResult = {
      id: "1",
      ...data,
      createdAt: "2025-05-07T00:00:00Z",
      updatedAt: "2025-05-07T00:00:00Z",
    };

    mockCategoryRepository.save.mockResolvedValue(expectedResult);

    const result = await categoryService.createCategory(data);

    expect(mockCategoryRepository.save).toHaveBeenCalledTimes(1);
    expect(mockCategoryRepository.save).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Ideas",
        description: "Categoría para guardar ideas innovadoras",
        userId: "user_123",
      }),
    );
    expect(result.id).toBe("1");
    expect(result.name).toBe("Ideas");
    expect(result.userId).toBe("user_123");
  });

  test("Crear: debería fallar al crear una categoría sin nombre", async () => {
    const data = {
      description: "Sin nombre",
      userId: "user_123",
    };

    await expect(categoryService.createCategory(data)).rejects.toThrow(
      "Category name is required",
    );
  });

  test("Obtener: debería devolver las categorías de un usuario específico", async () => {
    const mockCategories = [
      { id: "1", name: "Ideas", userId: "user_123" },
      { id: "2", name: "Tareas", userId: "user_123" },
    ];

    mockCategoryRepository.findByUserId.mockResolvedValue(mockCategories);

    const result = await categoryService.getCategoriesByUserId("user_123");

    expect(mockCategoryRepository.findByUserId).toHaveBeenCalledWith(
      "user_123",
    );
    expect(result).toEqual(mockCategories);
    expect(result.length).toBe(2);
  });

  test("Obtener por ID: debería devolver una categoría específica", async () => {
    const mockCategory = {
      id: "1",
      name: "Ideas",
      description: "Mis ideas",
      userId: "user_123",
    };

    mockCategoryRepository.findById.mockResolvedValue(mockCategory);

    const result = await categoryService.getCategoryById("1");

    expect(mockCategoryRepository.findById).toHaveBeenCalledWith("1");
    expect(result).toEqual(mockCategory);
  });

  test("Obtener por ID: debería fallar si la categoría no existe", async () => {
    mockCategoryRepository.findById.mockResolvedValue(null);

    await expect(categoryService.getCategoryById("999")).rejects.toThrow(
      "Category not found",
    );
  });
});
