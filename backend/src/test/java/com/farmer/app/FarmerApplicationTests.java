package com.farmer.app;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class FarmerApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void contextLoadsAndCropCrudWorks() throws Exception {
        mockMvc.perform(post("/api/crops")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Wheat\",\"area\":2.5}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Wheat"))
                .andExpect(jsonPath("$.area").value(2.5));

        mockMvc.perform(get("/api/crops"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Wheat"));

        mockMvc.perform(delete("/api/crops/1"))
                .andExpect(status().isOk());
    }
}
